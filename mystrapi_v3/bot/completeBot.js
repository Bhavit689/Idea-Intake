const Imap = require("node-imap");
const { simpleParser } = require("mailparser");
const { request, gql } = require("graphql-request");
const axios = require("axios");
const nodemailer = require("nodemailer");
const fs = require("fs");

// --------------------------------------
// 🔐 CONFIGURATION
// --------------------------------------

const GRAPHQL_ENDPOINT = "http://localhost:1337/graphql";

const EMAIL_USER = "abhishekmayani15@gmail.com";
const EMAIL_PASS = "vxqm ewac kjvv yzbe";
const JIRA_EMAIL = "support@abhishekmayani15.atlassian.net";

const STATUS_FILE = "./last-status.json"; // Used to persist status cache

// --------------------------------------
// 📩 IMAP CONFIG - FOR READING GMAIL
// --------------------------------------

const imapConfig = {
  user: EMAIL_USER,
  password: EMAIL_PASS,
  host: "imap.gmail.com",
  port: 993,
  tls: true,
};

// --------------------------------------
// 🔄 GraphQL Mutation: Create New Idea
// --------------------------------------

const CREATE_IDEA_MUTATION = gql`
  mutation CreateIdea($data: IdeaInput!) {
    createIdea(data: $data) {
      name
      email
      title
      ideaDescription
      coreConcepts
      dataRequire
      areaOfTechincalExploration
      expectedOutcomue
      businessArea
      ideaStatus
      priority
    }
  }
`;

// --------------------------------------
// 📥 Create Idea in Strapi
// --------------------------------------

const createIdea = async (ideaData) => {
  try {
    const variables = { data: ideaData };
    const res = await request(
      GRAPHQL_ENDPOINT,
      CREATE_IDEA_MUTATION,
      variables
    );
    console.log("✅ Created idea:", res.createIdea);
  } catch (err) {
    console.error(
      "❌ Failed to create idea:",
      err.response?.errors || err.message
    );
  }
};

// --------------------------------------
// 📧 Parse Incoming Email and Create Idea
// --------------------------------------

const extractFieldsFromBody = (body) => {
  const fields = {};

  const lines = body.split(/\r?\n/);
  for (const line of lines) {
    const [key, ...rest] = line.split(":");
    if (key && rest.length > 0) {
      fields[key.trim().toLowerCase().replace(/\s+/g, "_")] = rest
        .join(":")
        .trim();
    }
  }

  return fields;
};

const processEmail = async (email) => {
  const subject = email.subject || "";
  const body = email.text || email.html || "";

  console.log("📨 Processing email...");
  console.log("🔹 Subject:", subject);
  console.log("🔹 Body preview:", body.slice(0, 300));

  // ✅ Check if "jira" is in the subject (case-insensitive)
  if (!subject.toLowerCase().includes("jira")) {
    console.warn("⚠️ Subject does not contain 'jira'. Skipping.");
    return;
  }

  // Optional: Extract KAN-ID from subject if needed
  const jiraIdMatch = subject.match(/KAN-\d+/i);
  const jiraId = jiraIdMatch ? jiraIdMatch[0] : "Unknown-ID";

  const extracted = extractFieldsFromBody(body);

  const ideaTitle = `${jiraId} - ${extracted.title || "No Title"}`;

  const ideaData = {
    name: extracted.name || "Auto Generated",
    email: extracted.email || "bot@autobot.com",
    title: ideaTitle,
    ideaDescription: extracted.description || "No description",
    coreConcepts: extracted.core_concepts || "N/A",
    dataRequire: extracted.data_require || "No",
    areaOfTechincalExploration:
      extracted.area_of_technical_exploration || "Unknown",
    expectedOutcomue: extracted.expected_outcome || "TBD",
    businessArea: extracted.business_area || "General",
    ideaStatus: extracted.status || "Submitted",
    priority: extracted.priority || "Medium_Priority",
  };

  await createIdea(ideaData);
};

// --------------------------------------
// 📬 Read Emails via IMAP
// --------------------------------------

const startEmailSync = () => {
  const imap = new Imap(imapConfig);

  imap.once("ready", () => {
    imap.openBox("INBOX", false, () => {
      imap.search(["UNSEEN"], (err, results) => {
        if (err || !results || results.length === 0) {
          console.log("📭 No new emails.");
          imap.end();
          return;
        }

        const fetch = imap.fetch(results, { bodies: "" });
        fetch.on("message", (msg) => {
          msg.on("body", (stream) => {
            simpleParser(stream, async (err, parsed) => {
              if (err) return console.error("❌ Parse error:", err.message);
              await processEmail(parsed);
            });
          });
        });

        fetch.once("end", () => {
          console.log("✅ Email processing complete.");
          imap.end();
        });
      });
    });
  });

  imap.once("error", (err) => {
    console.error("❌ IMAP error:", err.message);
  });

  imap.once("end", () => {
    console.log("🔚 IMAP connection closed.");
  });

  imap.connect();
};

// --------------------------------------
// 🧠 Load and Save Status Map
// --------------------------------------

let lastStatusMap = {};
try {
  lastStatusMap = JSON.parse(fs.readFileSync(STATUS_FILE, "utf-8"));
  console.log("📂 Loaded last status map from file.");
} catch {
  console.log("🆕 Starting with empty status map.");
}

const saveStatusMap = () => {
  fs.writeFileSync(STATUS_FILE, JSON.stringify(lastStatusMap, null, 2));
};

// --------------------------------------
// 🔁 Poll Strapi for Status Updates
// --------------------------------------

const lastSeenIdeaIds = new Set();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS,
  },
});

const sendIdeaToJira = async (idea) => {
  const {
    title,
    name,
    oneSentenceSummary,
    ideaDescription,
    businessArea,
    ideaStatus,
    priority,
  } = idea;

  const mailOptions = {
    from: `"Idea Bot" <${EMAIL_USER}>`,
    to: JIRA_EMAIL,
    subject: `New Idea Created: ${title}`,
    text: `A new idea was submitted:\n\nTitle: ${title}
    Name: ${name || "N/A"}
    Priority: ${priority || "Medium_Priority"}
    Status: ${ideaStatus || "Submitted"}
    Business Area: ${businessArea || "General"}
    Summary: ${oneSentenceSummary || "N/A"}
    Description: ${ideaDescription || "N/A"}`,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`📨 Email sent to Jira for idea: ${title}`);
  } catch (err) {
    console.error("❌ Failed to send email to Jira:", err.message);
  }
};

const pollNewIdeas = async () => {
  try {
    const res = await axios.post(
      GRAPHQL_ENDPOINT,
      {
        query: `
          query {
            ideas(sort: "createdAt:desc", pagination: { limit: 10 }) {
              name
              title
              oneSentenceSummary
              ideaDescription
              businessArea
              ideaStatus
              priority
            }
          }
        `,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const ideas = res.data?.data?.ideas;

    if (!Array.isArray(ideas)) {
      console.error("❌ 'ideas' is not an array:", ideas);
      return;
    }

    for (const idea of ideas) {
      if (!idea) {
        console.warn("⚠️ Skipping undefined idea item");
        continue;
      }

      const { title, ideaStatus } = idea;
      const ideaId = title; // Since no `id`, use title as key

      if (!lastSeenIdeaIds.has(ideaId)) {
        console.log(`📤 New idea detected: ${title} (${ideaStatus})`);
        await sendIdeaToJira(idea);
        lastSeenIdeaIds.add(ideaId);
      }
    }
  } catch (err) {
    console.error(
      "❌ Error polling Strapi:",
      err.response?.data || err.message
    );
  }
};

setInterval(pollNewIdeas, 30000);
startEmailSync();
