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

// const imap = new Imap({
//   user: EMAIL_USER,
//   password: EMAIL_PASS,
//   host: "imap.gmail.com",
//   port: 993,
//   tls: true,
// });

// const openInbox = (cb) => {
//   imap.openBox("INBOX", false, cb);
// };

const extractJiraEpicFromSubject = (subject) => {
  const match = subject.match(/^([A-Z]+-\d+)\s+New Epic Created:\s+(.*)$/);
  if (match) {
    return {
      jiraId: match[1], // e.g., "CS-93"
      title: match[2], // e.g., "AM"
    };
  }
  return null;
};

const updateStrapiWithJiraId = async (title, jiraId) => {
  try {
    // First, find the idea by title to get its document ID
    const findResponse = await axios.post(
      GRAPHQL_ENDPOINT,

      {
        query: `

          query {

            ideas(filters: { title: { eq: "${title}" } }) {
                documentId
                title
            }

          }

        `,
      },

      { headers: { "Content-Type": "application/json" } }
    );

    const ideas = findResponse.data?.data?.ideas;

    if (!ideas || ideas.length === 0) {
      console.error(`❌ No idea found with title: ${title}`);

      return;
    }

    const documentId = ideas[0].documentId;

    console.log(
      `🔍 Found idea with Document ID: ${documentId} for title: ${title}`
    );

    const updateResponse = await axios.post(
      GRAPHQL_ENDPOINT,

      {
        query: `

          mutation {

            updateIdea(documentId: "${documentId}", data: { jiraId: "${jiraId}" }) {

              documentId
              jiraId

            }

          }

        `,
      },

      { headers: { "Content-Type": "application/json" } }
    );

    console.log("✅ Strapi update response:", updateResponse.data);
    console.log(
      `✅ Updated Strapi: ${title} → ${jiraId} (Document ID: ${documentId})`
    );
  } catch (err) {
    console.error(
      "❌ Failed to update Strapi:",
      err.response?.data || err.message
    );
  }
};

const processNewEmails = () => {
  console.log("🔁 Checking for new Jira emails...");

  const imap = new Imap({
    user: EMAIL_USER,
    password: EMAIL_PASS,
    host: "imap.gmail.com",
    port: 993,
    tls: true,
  });

  const openInbox = (cb) => {
    imap.openBox("INBOX", false, cb);
  };

  imap.once("ready", function () {
    console.log("📬 IMAP connection ready");

    openInbox(function (err, box) {
      if (err) {
        console.error("❌ Failed to open inbox:", err.message);
        imap.end();
        return;
      }

      console.log("📂 Inbox opened. Searching for Jira emails...");

      // const searchCriteria = [["UNSEEN"], ["FROM", JIRA_EMAIL]];
      const JIRA_FROM_EMAIL = "jira@abhishekmayani15.atlassian.net";
      const searchCriteria = [["UNSEEN"], ["FROM", JIRA_FROM_EMAIL]];

      imap.search(searchCriteria, function (err, results) {
        if (err) {
          console.error("❌ Search failed:", err.message);
          imap.end();
          return;
        }

        if (!results || results.length === 0) {
          console.log("📭 No new emails from Jira.");
          imap.end();
          return;
        }

        console.log(`📩 Found ${results.length} Jira email(s).`);

        const f = imap.fetch(results, { bodies: "", markSeen: true });

        f.on("message", function (msg) {
          msg.on("body", function (stream) {
            simpleParser(stream, async (err, parsed) => {
              if (err) {
                console.error("❌ Mail parsing error:", err.message);
                return;
              }

              const { subject } = parsed;
              console.log(`📨 Email received. Subject: ${subject}`);

              const result = extractJiraEpicFromSubject(subject);
              if (result) {
                const { jiraId, title } = result;
                console.log(`📥 Parsed Jira ID: ${jiraId}, Title: ${title}`);
                await updateStrapiWithJiraId(title, jiraId);
              } else {
                console.log(
                  "⚠️ Email subject did not match expected Jira format."
                );
              }
            });
          });
        });

        f.once("end", function () {
          console.log("✅ Done processing emails.");
          imap.end();
        });
      });
    });
  });

  imap.once("error", function (err) {
    console.error("❌ IMAP error:", err);
  });

  imap.once("end", function () {
    console.log("📤 IMAP connection closed.");
  });

  imap.connect();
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
    name,
    title,
    ideaDescription,
    businessArea,
    coreConcepts,
    dataRequire,
    areaOfTechincalExploration,
    expectedOutcomue,
    startTime,
    completeTime,
  } = idea;

  const ideaDatas = {
    name: name || "N/A",
    summary: title || "N/A",
    description: ideaDescription || "N/A",
    businessArea: businessArea || "General",
    coreConcepts: coreConcepts || "N/A",
    dataRequire: dataRequire || "N/A",
    areaOfTechincalExploration: areaOfTechincalExploration || "N/A",
    expectedOutcomue: expectedOutcomue || "N/A",
    startTime: startTime || "N/A",
    completeTime: completeTime || "N/A",
  };

  const mailOptions1 = {
    from: `"Idea Bot" <${EMAIL_USER}>`,
    to: JIRA_EMAIL,
    subject: `New Epic Created: ${title}`,
    text: `${JSON.stringify(ideaDatas, null, 2)}`,
  };

  try {
    await transporter.sendMail(mailOptions1);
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
              ideaDescription
              businessArea
              coreConcepts
              dataRequire
              areaOfTechincalExploration
              expectedOutcomue
              startTime
              completeTime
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
// startEmailSync();
setInterval(processNewEmails, 60000); // every 1 min
