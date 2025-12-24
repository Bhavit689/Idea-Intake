"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "@apollo/client";
import Header from "@/components/ui/Header";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
// import { Checkbox } from "@/components/ui/Checkbox";
import Button from "@/components/ui/Button";

import FormSection from "./components/FormSection";
import FileUpload from "./components/FileUpload";
import HelpPanel from "./components/HelpPanel";
import CharacterCounter from "./components/CharacterCounter";
import AutoSaveIndicator from "./components/AutoSaveIndicator";
import ValidationSummary from "./components/ValidationSummary";
import { SUBMIT_IDEA_MUTATION } from "@/utils/graphql/mutations";

const SubmitIdeaPage = () => {
  const router = useRouter();
  const [submitIdeaMutation, { loading: mutationLoading }] = useMutation(SUBMIT_IDEA_MUTATION);

  const [showValidationSummary, setShowValidationSummary] = useState(false);
  const [autoSaveStatus, setAutoSaveStatus] = useState("idle");
  const [lastSaved, setLastSaved] = useState("");
  const [expandedSections, setExpandedSections] = useState({ timeline: false, additional: false, solution: false });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    ideaTitle: "",
    businessArea: "",
    priority: "",
    oneSentenceSummary: "",
    problemStatement: "",
    startTime: "",
    completeTime: "",
    serviceLine: "",
    partnerNames: "",
    solution: "",
    uniqueValueProposition: "",
    // agreeToTerms: false,
  });

  console.log(formData);

  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState({});

  const businessAreaOptions = [
    { value: "technology", label: "Technology & Innovation" },
    { value: "operations", label: "Operations & Process" },
    { value: "marketing", label: "Marketing & Sales" },
    { value: "finance", label: "Finance & Accounting" },
    { value: "hr", label: "Human Resources" },
    { value: "service", label: "Customer Service" },
    { value: "development", label: "Product Development" },
    { value: "sustainability", label: "Sustainability" },
  ];

  const priorityOptions = [
    { value: "Low", label: "Low Priority" },
    { value: "Medium", label: "Medium Priority" },
    { value: "High", label: "High Priority" },
    { value: "Critical", label: "Critical Priority" },
  ];

  const serviceLineOptions = [
    { value: "consulting", label: "Consulting Services" },
    { value: "techSolution", label: "Technology Solutions" },
    { value: "supportService", label: "Support Services" },
    { value: "training&development", label: "Training & Development" },
    { value: "r&d", label: "Research & Development" },
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      if (formData.name || formData.email || formData.ideaTitle) {
        setAutoSaveStatus("saving");
        setTimeout(() => {
          setAutoSaveStatus("saved");
          setLastSaved(new Date().toLocaleTimeString());
        }, 1000);
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [formData]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Invalid email";

    if (!formData.ideaTitle.trim()) newErrors.ideaTitle = "Idea title is required";
    if (!formData.businessArea) newErrors.businessArea = "Business area is required";
    if (!formData.priority) newErrors.priority = "Priority is required";

    if (!formData.oneSentenceSummary.trim()) newErrors.oneSentenceSummary = "One sentence summary is required";
    else if (formData.oneSentenceSummary.length > 200) newErrors.oneSentenceSummary = "Max 200 characters";

    if (!formData.problemStatement.trim()) newErrors.problemStatement = "Problem statement is required";
    else if (formData.problemStatement.length > 1000) newErrors.problemStatement = "Max 1000 characters";

    // if (!formData.agreeToTerms) newErrors.agreeToTerms = "You must agree to the terms";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      setShowValidationSummary(true);
      return;
    }

    setShowValidationSummary(false);
    setAutoSaveStatus("saving");

    try {
      const { data } = await submitIdeaMutation({
        variables: {
          data: {
            title: formData.ideaTitle,
            name: formData.name,
            email: formData.email,
            businessArea: formData.businessArea,
            priority: formData.priority,
            oneSentenceSummary: formData.oneSentenceSummary,
            problemStatement: formData.problemStatement,
            serviceLine: formData.serviceLine,
            partnerNames: formData.partnerNames,
            solution: formData.solution,
            uniqueValueProposition: formData.uniqueValueProposition
            // startTime: formData.startTime,
            // completeTime: formData.completeTime,
          },  
        },       
      });

      setAutoSaveStatus("saved");
      alert(`Idea submitted successfully! ID: IDEA-${data.createIdea.data.id}`);
      router.push("/dashboard");
    } 
    catch (err) {
      setAutoSaveStatus("idle");
     console.log(err)
      alert("Something went wrong while submitting the idea. Please try again.");
    }
  };

  const handleSaveDraft = async () => {
    if (!formData.name.trim() || !formData.email.trim() || !formData.ideaTitle.trim()) {
      alert("Please fill in at least the name, email, and idea title to save as draft.");
      return;
    }

    setAutoSaveStatus("saving");

    try {
      const { data } = await submitIdeaMutation({
        variables: {
          data: {
            title: formData.ideaTitle,
            name: formData.name,
            email: formData.email,
            businessArea: formData.businessArea,
            priority: formData.priority,
            oneSentenceSummary: formData.oneSentenceSummary,
            problemStatement: formData.problemStatement,
            serviceLine: formData.serviceLine,
            partnerNames: formData.partnerNames,
            solution: formData.solution,
            uniqueValueProposition: formData.uniqueValueProposition,
            startTime: formData.startTime,
            completeTime: formData.completeTime,
          },
        },
      });

      setAutoSaveStatus("saved");
      setLastSaved(new Date().toLocaleTimeString());
      alert(`Draft saved successfully! ID: IDEA-${data.createIdea.data.id}`);
    } catch (err) {
      setAutoSaveStatus("idle");
      console.error("Error saving draft:", err);
      alert("Something went wrong while saving the draft. Please try again.");
    }
  };

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const isFormValid = () => {
    return (
      formData.name.trim() &&
      formData.email.trim() &&
      formData.ideaTitle.trim() &&
      formData.businessArea &&
      formData.priority &&
      formData.oneSentenceSummary.trim() &&
      formData.problemStatement.trim() 
      // formData.agreeToTerms
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <Breadcrumb
            customItems={[
              {
                label: "Dashboard",
                path: "/dashboard",
                icon: "LayoutDashboard",
              },
              {
                label: "Submit Idea",
                path: "/submit-idea",
                icon: "Plus",
                current: true,
              },
            ]}
          />

          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Submit New Idea
            </h1>
            <p className="text-muted-foreground">
              Share your innovative ideas to help drive organizational growth
              and improvement.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <ValidationSummary
                  errors={errors}
                  isVisible={showValidationSummary}
                />

                {/* Auto-save indicator */}
                <div className="flex justify-between items-center">
                  <div></div>
                  <AutoSaveIndicator
                    status={autoSaveStatus}
                    lastSaved={lastSaved}
                  />
                </div>

                {/* Basic Information */}
                <FormSection
                  title="Basic Information"
                  description="Provide your contact details and idea overview"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Full Name"
                      type="text"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) =>
                        handleInputChange("name", e.target.value)
                      }
                      error={errors.name}
                      required
                    />
                    <Input
                      label="Email Address"
                      type="email"
                      placeholder="Enter your email address"
                      value={formData.email}
                      onChange={(e) =>
                        handleInputChange("email", e.target.value)
                      }
                      error={errors.email}
                      required
                    />
                  </div>

                  <Input
                    label="Idea Title"
                    type="text"
                    placeholder="Enter a clear, descriptive title for your idea"
                    value={formData.ideaTitle}
                    onChange={(e) =>
                      handleInputChange("ideaTitle", e.target.value)
                    }
                    error={errors.ideaTitle}
                    required
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Select
                      label="Business Area"
                      placeholder="Select business area"
                      options={businessAreaOptions}
                      value={formData.businessArea}
                      onChange={(value) =>
                        handleInputChange("businessArea", value)
                      }
                      error={errors.businessArea}
                      required
                    />
                    <Select
                      label="Priority Level"
                      placeholder="Select priority level"
                      options={priorityOptions}
                      value={formData.priority}
                      onChange={(value) => handleInputChange("priority", value)}
                      error={errors.priority}
                      required
                    />
                  </div>
                </FormSection>

                {/* Idea Description */}
                <FormSection
                  title="Idea Description"
                  description="Describe your idea and the problem it solves"
                >
                  <div className="space-y-4">
                    <div>
                      <Input
                        label="One Sentence Summary"
                        type="text"
                        placeholder="Summarize your idea in one clear sentence"
                        value={formData.oneSentenceSummary}
                        onChange={(e) =>
                          handleInputChange(
                            "oneSentenceSummary",
                            e.target.value
                          )
                        }
                        error={errors.oneSentenceSummary}
                        required
                      />
                      <CharacterCounter
                        current={formData.oneSentenceSummary.length}
                        max={200}
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Problem Statement{" "}
                        <span className="text-destructive">*</span>
                      </label>
                      <textarea
                        placeholder="Describe the problem your idea addresses. What challenges does it solve?"
                        value={formData.problemStatement}
                        onChange={(e) =>
                          handleInputChange("problemStatement", e.target.value)
                        }
                        rows={6}
                        className={`w-full px-3 py-2 border rounded-md text-sm transition-smooth resize-none ${
                          errors.problemStatement
                            ? "border-destructive focus:border-destructive focus:ring-destructive/20"
                            : "border-border focus:border-primary focus:ring-primary/20"
                        } focus:outline-none focus:ring-2`}
                      />
                      {errors.problemStatement && (
                        <p className="text-sm text-destructive mt-1">
                          {errors.problemStatement}
                        </p>
                      )}
                      <CharacterCounter
                        current={formData.problemStatement.length}
                        max={1000}
                        className="mt-2"
                      />
                    </div>
                  </div>
                </FormSection>

                {/* Timeline Section */}
                <FormSection
                  title="Timeline"
                  description="Specify expected start and completion dates"
                  isOptional={true}
                  isExpanded={expandedSections.timeline}
                  onToggle={() => toggleSection("timeline")}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Expected Start Date"
                      type="date"
                      value={formData.startTime}
                      onChange={(e) =>
                        handleInputChange("startTime", e.target.value)
                      }
                    />
                    <Input
                      label="Expected Completion Date"
                      type="date"
                      value={formData.completeTime}
                      onChange={(e) =>
                        handleInputChange("completeTime", e.target.value)
                      }
                    />
                  </div>
                </FormSection>

                {/* Additional Details */}
                <FormSection
                  title="Additional Details"
                  description="Provide additional context and collaboration information"
                  isOptional={true}
                  isExpanded={expandedSections.additional}
                  onToggle={() => toggleSection("additional")}
                >
                  <Select
                    label="Service Line"
                    placeholder="Select relevant service line"
                    options={serviceLineOptions}
                    value={formData.serviceLine}
                    onChange={(value) =>
                      handleInputChange("serviceLine", value)
                    }
                  />

                  <Input
                    label="Partner Names"
                    type="text"
                    placeholder="List any partners or collaborators (comma-separated)"
                    value={formData.partnerNames}
                    onChange={(e) =>
                      handleInputChange("partnerNames", e.target.value)
                    }
                    description="Include names of colleagues or external partners involved"
                  />
                </FormSection>

                {/* Solution Details */}
                <FormSection
                  title="Solution Details"
                  description="Elaborate on your proposed solution and its unique value"
                  isOptional={true}
                  isExpanded={expandedSections.solution}
                  onToggle={() => toggleSection("solution")}
                >
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Proposed Solution
                      </label>
                      <textarea
                        placeholder="Describe your proposed solution in detail. How will it work?"
                        value={formData.solution}
                        onChange={(e) =>
                          handleInputChange("solution", e.target.value)
                        }
                        rows={5}
                        className="w-full px-3 py-2 border border-border rounded-md text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-smooth resize-none"
                      />
                      <CharacterCounter
                        current={formData.solution.length}
                        max={1500}
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Unique Value Proposition
                      </label>
                      <textarea
                        placeholder="What makes your idea unique? What value will it bring to the organization?"
                        value={formData.uniqueValueProposition}
                        onChange={(e) =>
                          handleInputChange(
                            "uniqueValueProposition",
                            e.target.value
                          )
                        }
                        rows={4}
                        className="w-full px-3 py-2 border border-border rounded-md text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-smooth resize-none"
                      />
                      <CharacterCounter
                        current={formData.uniqueValueProposition.length}
                        max={1000}
                        className="mt-2"
                      />
                    </div>
                  </div>
                </FormSection>

                {/* File Upload */}
                <FormSection
                  title="Supporting Documents"
                  description="Upload any relevant documents, images, or files"
                  isOptional={true}
                >
                  <FileUpload
                    files={files}
                    onFilesChange={setFiles}
                    maxFiles={5}
                    maxSize={10 * 1024 * 1024}
                  />
                </FormSection>

                {/* Terms and Conditions */}
                <FormSection title="Terms and Conditions">
                  <div className="bg-muted p-4 rounded-lg mb-4">
                    <p className="text-sm text-muted-foreground">
                      By submitting this idea, you acknowledge that:
                    </p>
                    <ul className="text-sm text-muted-foreground mt-2 space-y-1 list-disc list-inside">
                      <li>
                        The idea becomes part of the company's innovation
                        pipeline
                      </li>
                      <li>
                        You may be contacted for further clarification or
                        collaboration
                      </li>
                      <li>
                        The company reserves the right to implement or modify
                        the idea
                      </li>
                      <li>
                        You will be credited for your contribution if the idea
                        is implemented
                      </li>
                    </ul>
                  </div>

                  {/* <Checkbox
                    label="I agree to the terms and conditions"
                    checked={formData.agreeToTerms}
                    onChange={(e) =>
                      handleInputChange("agreeToTerms", e.target.checked)
                    }
                    error={errors.agreeToTerms}
                    required
                  /> */}
                </FormSection>

                {/* Submit Button */}
                <div className="flex items-center justify-between pt-6 border-t border-border">
                  <Button
                    variant="outline"
                    onClick={() => router.push("/dashboard")}
                    type="button"
                    disabled={mutationLoading}
                  >
                    Cancel
                  </Button>

                  <div className="flex items-center space-x-4">
                    <Button
                      variant="secondary"
                      type="button"
                      onClick={handleSaveDraft}
                      disabled={mutationLoading}
                      loading={mutationLoading && autoSaveStatus === "saving"}
                    >
                      Save Draft
                    </Button>

                    <Button
                      type="submit"
                      disabled={!isFormValid() || mutationLoading}
                      loading={mutationLoading}
                      iconName="Send"
                      iconPosition="right"
                    >
                      Submit Idea
                    </Button>
                  </div>
                </div>
              </form>
            </div>

            {/* Help Panel */}
            <div className="lg:col-span-4">
              <div className="sticky top-24">
                <HelpPanel />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SubmitIdeaPage;
