import React, { useState, useEffect } from 'react';
import { useRouter } from "next/navigation";

import { useMutation } from "@apollo/client";
//import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import { Checkbox } from '../../components/ui/Checkbox';
import Button from '../../components/ui/Button';

import FormSection from './components/FormSection';
import FileUpload from './components/FileUpload';
import HelpPanel from './components/HelpPanel';
import CharacterCounter from './components/CharacterCounter';
import AutoSaveIndicator from './components/AutoSaveIndicator';
import ValidationSummary from './components/ValidationSummary';
import DragDropRanking from './components/DragDropRanking';
import CollapsibleSection from './components/CollapsibleSection';
import { SUBMIT_IDEA_MUTATION } from "@/utils/graphql/mutations";
import { app,authentication  } from "@microsoft/teams-js";
import SuccessModal from "@/components/SuccessModal";
import ErrorModal from "@/components/ErrorModal";

const SubmitIdeaPage = () => {
  //const navigate = useNavigate();
  const router = useRouter();
  const [submitIdeaMutation, { loading: mutationLoading }] = useMutation(SUBMIT_IDEA_MUTATION);
  const [showValidationSummary, setShowValidationSummary] = useState(false);
  const [autoSaveStatus, setAutoSaveStatus] = useState('idle');
  const [lastSaved, setLastSaved] = useState('');
  const [userEmail, setUserEmail] = useState("");
  const [userName, setUserName] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [expandedSections, setExpandedSections] = useState({
    solution: false,
    industryRanking: false,
    targetMarket:false
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    ideaTitle: '',
    ideaDescription: '',
    coreConcepts:'',
    dataRequire:'',
    areaOfTechincalExploration:'',
    expectedOutcomue:'',
    businessArea: '',
    ideaStatus: '',
    priority: '',
    sponsorStatus: '',
    sponsorNames: '',
    oneSentenceSummary: '',
    problemStatement: '',
    serviceLine: '',
    targetAudience: '',
    clientList: '',
    solution: '',
    uniqueValueProposition: '',
    currentSolutions: '',
    clearMetric: '',
    sizeOfPrize: '',
    soldToClient: '',
    clientFee: '',
    developmentStage: '',
    fundingRequirements: '',
    competitorAnalysis: '',
    spokeToOthers: '',
    submittedToOtherGroups: '',
    agreeToTerms: false
  });

  const [industryRanking, setIndustryRanking] = useState([
    { id: 'asset-management', label: 'Asset Management & Private Equity' },
    { id: 'consumer-retail', label: 'Consumer & Retail' },
    { id: 'energy-chemicals', label: 'Energy & Chemicals' },
    { id: 'federal-government', label: 'Federal Government' },
    { id: 'financial-services', label: 'Financial Services' },
    { id: 'healthcare-life-sciences', label: 'Healthcare & Life Sciences' },
    { id: 'industrial-manufacturing', label: 'Industrial Manufacturing' },
    { id: 'media-telecom', label: 'Media & Telecom' },
    { id: 'state-local-education', label: 'State, Local & Education' },
    { id: 'technology', label: 'Technology' }
  ]);

  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState({});

  // Updated business area options
  const businessAreaOptions = [
    { value: 'advisory-consulting', label: 'Advisory-Consulting' },
    { value: 'advisory-das', label: 'Advisory-DAS' },
    { value: 'audit', label: 'Audit' },
    { value: 'tax', label: 'Tax' },
    { value: 'bpg', label: 'BPG' },
    { value: 'ai-di', label: 'AI & DI' }
  ];

  const statusOptions = [
    { value: 'submitted', label: 'Submitted' },
    { value: 'under-review', label: 'Under Review' },
    { value: 'approved', label: 'Approved' },
    { value: 'in-poc', label: 'In POC' },
    { value: 'completed', label: 'Completed' },
    { value: 'withdraw', label: 'Withdraw' }
  ];

  const priorityOptions = [
    { value: 'high', label: 'High' },
    { value: 'medium', label: 'Medium' },
    { value: 'low', label: 'Low' }
  ];

  const sponsorStatusOptions = [
    { value: 'yes', label: 'Yes' },
    { value: 'no', label: 'No' }
  ];

  // Size of Prize options
  const sizeOfPrizeOptions = [
    { value: 'under-250k', label: 'Under $250K' },
    { value: '250k-500k', label: '$250k-$500K' },
    { value: '500k-1m', label: '$500k-$1M' },
    { value: '1m-5m', label: '$1M-$5M' },
    { value: 'over-5m', label: 'Over $5M' },
    { value: 'unsure', label: 'Unsure' }
  ];

  // Current Development Stage options
  const developmentStageOptions = [
    { value: 'concept', label: 'Concept (idea generation phase)' },
    { value: 'prototype', label: 'Prototype (initial version developed)' },
    { value: 'mvp', label: 'Minimum Viable Product (MVP developed and tested)' },
    { value: 'launched', label: 'Launched (available in the market)' }
  ];

  // Yes/No options for radio buttons
  const yesNoOptions = [
    { value: 'yes', label: 'Yes' },
    { value: 'no', label: 'No' }
  ];

  useEffect(() => {
      // Ensure we're inside Teams
      if (window?.self !== window?.top) {
        app.initialize().then(() => {
          app.getContext().then((context) => {
            const email = context?.user?.userPrincipalName || "";
            setUserEmail(email);
  
            // Derive user name from email
            const nameFromEmail = email
              .split("@")[0]
              .replace(/[._-]/g, " ") // replace dots/underscores/hyphens
              .replace(/\b\w/g, (c) => c.toUpperCase()); // title case
  
            setUserName(nameFromEmail);
          });
        }).catch((err) => {
          console.error("Teams SDK initialization failed:", err);
        });
      } else {
        console.log("Not running inside Microsoft Teams.");
      }
    }, []);

  useEffect(() => {
      if (userName || userEmail) {
        setFormData((prev) => ({
          ...prev,
          name: userName || prev.name,
          email: userEmail || prev.email
        }));
      }
    }, [userName, userEmail]);

  // Auto-save functionality
  useEffect(() => {
    const timer = setTimeout(() => {
      if (formData.name || formData.email || formData.ideaTitle) {
        setAutoSaveStatus('saving');
        setTimeout(() => {
          setAutoSaveStatus('saved');
          setLastSaved(new Date().toLocaleTimeString());
        }, 1000);
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [formData]);

  const uploadFilesToStrapi = async (filesWithMeta) => {
    const formData = new FormData();
    console.log("Files to upload:", filesWithMeta);

    filesWithMeta.forEach((f) => {
      formData.append("files", f.file); // ✅ only the actual File object
    });

    const res = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_URL}/api/upload`, {
      method: "POST",
      body: formData,
      headers: {
        // If using authentication:
        // Authorization: `Bearer ${jwtToken}`
      },
    });

    if (!res.ok) {
      const error = await res.json();
      console.error("Upload failed:", error);
      throw new Error(error?.error?.message || "Upload failed");
    }

    const uploaded = await res.json();
    return uploaded.map((file) => file.id); // return file IDs
  };



  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear sponsor names when sponsor status changes to "no"
    if (field === 'sponsorStatus' && value === 'no') {
      setFormData(prev => ({ ...prev, sponsorNames: '' }));
      if (errors.sponsorNames) {
        setErrors(prev => ({ ...prev, sponsorNames: '' }));
      }
    }
    
    // Clear client fee when sold to client changes to "no"
    if (field === 'soldToClient' && value === 'no') {
      setFormData(prev => ({ ...prev, clientFee: '' }));
      if (errors.clientFee) {
        setErrors(prev => ({ ...prev, clientFee: '' }));
      }
    }
    
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.ideaTitle.trim()) {
      newErrors.ideaTitle = 'Idea title is required';
    }

    if (!formData.ideaDescription.trim()) {
      newErrors.ideaDescription = 'Idea Description is required';
    } else if (formData.ideaDescription.length > 1000) {
      newErrors.ideaDescription = 'Idea Description must be 1000 characters or less';
    }

    if (!formData.coreConcepts.trim()) {
      newErrors.coreConcepts = 'Core Concepts is required';
    } else if (formData.coreConcepts.length > 1000) {
      newErrors.coreConcepts = 'Core Concepts must be 1000 characters or less';
    }

    if (!formData.dataRequire.trim()) {
      newErrors.dataRequire = 'Idea Data Require';
    } else if (formData.dataRequire.length > 1000) {
      newErrors.dataRequire = 'Idea Data Require must be 1000 characters or less';
    }

    if (!formData.areaOfTechincalExploration.trim()) {
      newErrors.areaOfTechincalExploration = 'Area Of Techincal Exploration is required';
    } else if (formData.areaOfTechincalExploration.length > 1000) {
      newErrors.areaOfTechincalExploration = 'Area Of Techincal Exploration must be 1000 characters or less';
    }

    if (!formData.expectedOutcomue.trim()) {
      newErrors.expectedOutcomue = 'Expected Outcomue is required';
    } else if (formData.expectedOutcomue.length > 1000) {
      newErrors.expectedOutcomue = 'Expected Outcomue must be 1000 characters or less';
    }

    if (!formData.businessArea) {
      newErrors.businessArea = 'Business area is required';
    }

    // if (!formData.ideaStatus) {
    //   newErrors.ideaStatus = 'Status is required';
    // }

    if (!formData.priority) {
      newErrors.priority = 'Priority is required';
    }

    if (!formData.sponsorStatus) {
      newErrors.sponsorStatus = 'Sponsor status is required';
    }

    // Validate sponsor names when sponsor status is "yes"
    if (formData.sponsorStatus === 'yes') {
      if (!formData.sponsorNames.trim()) {
        newErrors.sponsorNames = 'Sponsor names are required when sponsor status is Yes';
      } else if (formData.sponsorNames.length > 500) {
        newErrors.sponsorNames = 'Sponsor names must be 500 characters or less';
      }
    }

    if (!formData.oneSentenceSummary.trim()) {
      newErrors.oneSentenceSummary = 'One sentence summary is required';
    } else if (formData.oneSentenceSummary.length > 200) {
      newErrors.oneSentenceSummary = 'Summary must be 200 characters or less';
    }

    if (!formData.problemStatement.trim()) {
      newErrors.problemStatement = 'Problem statement is required';
    } else if (formData.problemStatement.length > 1000) {
      newErrors.problemStatement = 'Problem statement must be 1000 characters or less';
    }

    // Validate new target market fields
    // if (!formData.targetAudience.trim()) {
    //   newErrors.targetAudience = 'Target audience is required';
    // }

    // if (!formData.clientList.trim()) {
    //   newErrors.clientList = 'Client list is required';
    // }

    if (!formData.solution.trim()) {
      newErrors.solution = 'Solution description is required';
    } else if (formData.solution.length > 1500) {
      newErrors.solution = 'Solution description must be 1500 characters or less';
    }

    if (!formData.uniqueValueProposition.trim()) {
      newErrors.uniqueValueProposition = 'Unique value proposition is required';
    } else if (formData.uniqueValueProposition.length > 1000) {
      newErrors.uniqueValueProposition = 'Unique value proposition must be 1000 characters or less';
    }

    if (!formData.currentSolutions.trim()) {
      newErrors.currentSolutions = 'Current solutions information is required';
    }

    if (!formData.clearMetric.trim()) {
      newErrors.clearMetric = 'Clear metric is required';
    }

    // Validate new required fields
    if (!formData.sizeOfPrize) {
      newErrors.sizeOfPrize = 'Size of the prize is required';
    }

    if (!formData.soldToClient) {
      newErrors.soldToClient = 'Please indicate if you have sold this to a client';
    }

    // Validate client fee when sold to client is "yes"
    if (formData.soldToClient === 'yes') {
      if (!formData.clientFee.trim()) {
        newErrors.clientFee = 'Client fee is required when you have sold this to a client';
      }
    }

    if (!formData.developmentStage) {
      newErrors.developmentStage = 'Current development stage is required';
    }

    if (!formData.fundingRequirements.trim()) {
      newErrors.fundingRequirements = 'Funding requirements information is required';
    }

    if (!formData.competitorAnalysis.trim()) {
      newErrors.competitorAnalysis = 'Competitor analysis is required';
    }

    if (!formData.spokeToOthers.trim()) {
      newErrors.spokeToOthers = 'Please indicate who else you have spoken to about this idea';
    }

    if (!formData.submittedToOtherGroups) {
      newErrors.submittedToOtherGroups = 'Please indicate if this idea has been submitted to other groups';
    }

    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    router.push("/dashboard");
  };

  const handleErrorClose = () => {
    setShowError(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('in hnadlesub');
    if (!validateForm()) {
      setShowValidationSummary(true);
      return;
    }

    setShowValidationSummary(false);
    
    // Simulate submission
    setAutoSaveStatus('saving');

    // Step 1: Upload files to Strapi via REST
    let uploadedFileIds = [];
    if (files.length > 0) {
      uploadedFileIds = await uploadFilesToStrapi(files);
    }

    try {
      const { data } = await submitIdeaMutation({
        variables: {
          data: {
            name: formData.name,
            email: formData.email,
            title: formData.ideaTitle,
            ideaDescription: formData.ideaDescription,
            coreConcepts:formData.coreConcepts,
            dataRequire:formData.dataRequire,
            areaOfTechincalExploration:formData.areaOfTechincalExploration,
            expectedOutcomue: formData.expectedOutcomue,            
            businessArea: formData.businessArea,
            ideaStatus: 'submitted',
            priority: formData.priority,
            sponsorStatus: formData.sponsorStatus,
            sponsorNames: formData.sponsorNames,
            oneSentenceSummary: formData.oneSentenceSummary,
            problemStatement: formData.problemStatement,
            serviceLine: formData.serviceLine,
            targetAudience: formData.targetAudience,
            clientList:formData.clientList,
            solution: formData.solution,
            uniqueValueProposition: formData.uniqueValueProposition,
            currentSolutions: formData.currentSolutions,
            clearMetric: formData.clearMetric,
            sizeOfPrize: formData.sizeOfPrize,
            soldToClient: formData.soldToClient === 'yes',
            clientFee: formData.clientFee,
            developmentStage: formData.developmentStage,
            fundingRequirements: formData.fundingRequirements,
            competitorAnalysis: formData.competitorAnalysis,
            spokeToOthers: formData.spokeToOthers,
            submittedToOtherGroups: formData.submittedToOtherGroups === 'yes',
            supportingDocs: uploadedFileIds
            
            // startTime: formData.startTime,
            // completeTime: formData.completeTime,
          },  
        },       
      });

      setAutoSaveStatus("saved");
      setShowSuccess(true);
      //alert(`Idea submitted successfully! ID: IDEA-${data.createIdea.data.id}`);
      //router.push("/dashboard");
    } 
    catch (err) {
      setAutoSaveStatus("idle");
     console.log(err)
      //alert("Something went wrong while submitting the idea. Please try again.");
      setErrorMessage(err?.message || "Something went wrong!");
      setShowError(true);
    }
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const isFormValid = () => {
    const basicValidation = formData.name.trim() &&
           formData.email.trim() &&
           formData.ideaTitle.trim() &&
           formData.ideaDescription.trim() &&
           formData.coreConcepts.trim() &&
           formData.dataRequire.trim() &&
           formData.areaOfTechincalExploration.trim() &&
           formData.expectedOutcomue.trim() &&        
           formData.businessArea &&
           //formData.ideaStatus &&
           formData.priority &&
           formData.sponsorStatus &&
           formData.oneSentenceSummary.trim() &&
           formData.problemStatement.trim() &&
           //formData.targetAudience.trim() &&
           //formData.clientList.trim() &&
           formData.solution.trim() &&
           formData.uniqueValueProposition.trim() &&
           formData.currentSolutions.trim() &&
           formData.clearMetric.trim() &&
           formData.sizeOfPrize &&
           formData.soldToClient &&
           formData.developmentStage &&
           formData.fundingRequirements.trim() &&
           formData.competitorAnalysis.trim() &&
           formData.spokeToOthers.trim() &&
           formData.submittedToOtherGroups &&
           formData.agreeToTerms;

    // Additional validation for sponsor names when sponsor status is "yes"
    if (formData.sponsorStatus === 'yes') {
      if (!formData.sponsorNames.trim()) return false;
    }

    // Additional validation for client fee when sold to client is "yes"
    if (formData.soldToClient === 'yes') {
      if (!formData.clientFee.trim()) return false;
    }

    return basicValidation;
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* <Breadcrumb customItems={[
            { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
            { label: 'Submit Idea', path: '/submit-idea', icon: 'Plus', current: true }
          ]} /> */}

          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Submit New Idea</h1>
            <p className="text-muted-foreground">
              Share your innovative ideas to help drive organizational growth and improvement.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-12">

                     {showSuccess && (
                        <SuccessModal
                          message="Your idea has been submitted successfully."
                          onClose={handleSuccessClose}
                        />
                      )}

                      {showError && (
                        <ErrorModal
                          message={errorMessage}
                          onClose={handleErrorClose}
                        />
                      )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <ValidationSummary errors={errors} isVisible={showValidationSummary} />

                {/* Auto-save indicator */}
                <div className="flex justify-between items-center">
                  <div></div>
                  <AutoSaveIndicator status={autoSaveStatus} lastSaved={lastSaved} />
                </div>

                {/* Basic Information */}
                <FormSection
                  title="Idea details"
                  description="Provide your contact details and idea overview"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Full Name"
                      type="text"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      error={errors.name}
                      required
                    />
                    <Input
                      label="Email Address"
                      type="email"
                      placeholder="Enter your email address"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      error={errors.email}
                      required
                    />
                  </div>
                  
                  <Input
                    label="Idea Title"
                    type="text"
                    placeholder="Enter a clear, descriptive title for your idea"
                    value={formData.ideaTitle}
                    onChange={(e) => handleInputChange('ideaTitle', e.target.value)}
                    error={errors.ideaTitle}
                    required
                  />
                  <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Description <span className="text-destructive">*</span>
                      </label>
                      <textarea
                        placeholder="Idea Description"
                        value={formData.ideaDescription}
                        onChange={(e) => handleInputChange('ideaDescription', e.target.value)}
                        rows={6}
                        className={`w-full px-3 py-2 border rounded-md text-sm transition-smooth resize-none ${
                          errors.ideaDescription 
                            ? 'border-destructive focus:border-destructive focus:ring-destructive/20' :'border-border focus:border-primary focus:ring-primary/20'
                        } focus:outline-none focus:ring-2`}
                      />
                      {errors.ideaDescription && (
                        <p className="text-sm text-destructive mt-1">{errors.ideaDescription}</p>
                      )}
                      <CharacterCounter 
                        current={formData.ideaDescription.length} 
                        max={1000} 
                        className="mt-2"
                      />
                  </div>

                  <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Core Concepts <span className="text-destructive">*</span>
                      </label>
                      <textarea
                        placeholder="Core Concept Of Idea?"
                        value={formData.coreConcepts}
                        onChange={(e) => handleInputChange('coreConcepts', e.target.value)}
                        rows={6}
                        className={`w-full px-3 py-2 border rounded-md text-sm transition-smooth resize-none ${
                          errors.coreConcepts 
                            ? 'border-destructive focus:border-destructive focus:ring-destructive/20' :'border-border focus:border-primary focus:ring-primary/20'
                        } focus:outline-none focus:ring-2`}
                      />
                      {errors.coreConcepts && (
                        <p className="text-sm text-destructive mt-1">{errors.coreConcepts}</p>
                      )}
                      <CharacterCounter 
                        current={formData.coreConcepts.length} 
                        max={1000} 
                        className="mt-2"
                      />
                  </div>
                  <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Data Require <span className="text-destructive">*</span>
                      </label>
                      <textarea
                        placeholder="Data Require ?"
                        value={formData.dataRequire}
                        onChange={(e) => handleInputChange('dataRequire', e.target.value)}
                        rows={6}
                        className={`w-full px-3 py-2 border rounded-md text-sm transition-smooth resize-none ${
                          errors.dataRequire 
                            ? 'border-destructive focus:border-destructive focus:ring-destructive/20' :'border-border focus:border-primary focus:ring-primary/20'
                        } focus:outline-none focus:ring-2`}
                      />
                      {errors.dataRequire && (
                        <p className="text-sm text-destructive mt-1">{errors.dataRequire}</p>
                      )}
                      <CharacterCounter 
                        current={formData.dataRequire.length} 
                        max={1000} 
                        className="mt-2"
                      />
                  </div>
                  <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Area of Techical Exploration <span className="text-destructive">*</span>
                      </label>
                      <textarea
                        placeholder="Area of Technical Exploration?"
                        value={formData.areaOfTechincalExploration}
                        onChange={(e) => handleInputChange('areaOfTechincalExploration', e.target.value)}
                        rows={6}
                        className={`w-full px-3 py-2 border rounded-md text-sm transition-smooth resize-none ${
                          errors.areaOfTechincalExploration 
                            ? 'border-destructive focus:border-destructive focus:ring-destructive/20' :'border-border focus:border-primary focus:ring-primary/20'
                        } focus:outline-none focus:ring-2`}
                      />
                      {errors.areaOfTechincalExploration && (
                        <p className="text-sm text-destructive mt-1">{errors.areaOfTechincalExploration}</p>
                      )}
                      <CharacterCounter 
                        current={formData.areaOfTechincalExploration.length} 
                        max={1000} 
                        className="mt-2"
                      />
                  </div>
                  <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Expected Outcomes <span className="text-destructive">*</span>
                      </label>
                      <textarea
                        placeholder="Expected Outcomes?"
                        value={formData.expectedOutcomue}
                        onChange={(e) => handleInputChange('expectedOutcomue', e.target.value)}
                        rows={6}
                        className={`w-full px-3 py-2 border rounded-md text-sm transition-smooth resize-none ${
                          errors.expectedOutcomue 
                            ? 'border-destructive focus:border-destructive focus:ring-destructive/20' :'border-border focus:border-primary focus:ring-primary/20'
                        } focus:outline-none focus:ring-2`}
                      />
                      {errors.expectedOutcomue && (
                        <p className="text-sm text-destructive mt-1">{errors.expectedOutcomue}</p>
                      )}
                      <CharacterCounter 
                        current={formData.expectedOutcomue.length} 
                        max={1000} 
                        className="mt-2"
                      />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Select
                      label="Business Area"
                      placeholder="Select business area"
                      options={businessAreaOptions}
                      value={formData.businessArea}
                      onChange={(value) => handleInputChange('businessArea', value)}
                      error={errors.businessArea}
                      required
                    />
                    {/* <Select
                      label="Status"
                      placeholder="Select status"
                      options={statusOptions}
                      value={formData.ideaStatus}
                      onChange={(value) => handleInputChange('ideaStatus', value)}
                      
                    /> */}
                    <Select
                      label="Priority Level"
                      placeholder="Select priority level"
                      options={priorityOptions}
                      value={formData.priority}
                      onChange={(value) => handleInputChange('priority', value)}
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
                        onChange={(e) => handleInputChange('oneSentenceSummary', e.target.value)}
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
                        Problem Statement <span className="text-destructive">*</span>
                      </label>
                      <textarea
                        placeholder="Describe the problem your idea addresses. What challenges does it solve?"
                        value={formData.problemStatement}
                        onChange={(e) => handleInputChange('problemStatement', e.target.value)}
                        rows={6}
                        className={`w-full px-3 py-2 border rounded-md text-sm transition-smooth resize-none ${
                          errors.problemStatement 
                            ? 'border-destructive focus:border-destructive focus:ring-destructive/20' :'border-border focus:border-primary focus:ring-primary/20'
                        } focus:outline-none focus:ring-2`}
                      />
                      {errors.problemStatement && (
                        <p className="text-sm text-destructive mt-1">{errors.problemStatement}</p>
                      )}
                      <CharacterCounter 
                        current={formData.problemStatement.length} 
                        max={1000} 
                        className="mt-2"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Select
                      label="Sponsor Status"
                      placeholder="Do you have sponsor support?"
                      options={sponsorStatusOptions}
                      value={formData.sponsorStatus}
                      onChange={(value) => handleInputChange('sponsorStatus', value)}
                      error={errors.sponsorStatus}
                      description="Indicate whether you have identified a sponsor for this idea"
                      required
                    />
                    
                    {/* Conditional sponsor names input */}
                    {formData.sponsorStatus === 'yes' && (
                      <div className="mt-4">
                        <Input
                          label="Sponsor Names"
                          type="text"
                          placeholder="Enter sponsor names separated by commas (e.g., John Smith, Sarah Johnson)"
                          value={formData.sponsorNames}
                          onChange={(e) => handleInputChange('sponsorNames', e.target.value)}
                          error={errors.sponsorNames}
                          description="List the names of your sponsors, separated by commas"
                          required
                        />
                        <CharacterCounter 
                          current={formData.sponsorNames.length} 
                          max={500} 
                          className="mt-2"
                        />
                      </div>
                    )}
                  </div>

                  {/* Service Line - now a textbox */}
                  <Input
                    label="Service Line"
                    type="text"
                    placeholder="Enter the relevant service line"
                    value={formData.serviceLine}
                    onChange={(e) => handleInputChange('serviceLine', e.target.value)}
                    description="Which service line does this idea primarily relate to?"
                  />
                </FormSection>

                {/* Target Market Section - Updated */}
                <FormSection
                  title="Target Market"
                  description="Define your target market and rank applicable industries"
                  isOptional={true}
                  isExpanded={expandedSections.targetMarket}
                  onToggle={() => toggleSection("targetMarket")}
                >
                  <div className="space-y-4">
                    <Input
                      label="Target Audience"
                      type="text"
                      placeholder="Define the specific group of people and businesses"
                      value={formData.targetAudience}
                      onChange={(e) => handleInputChange('targetAudience', e.target.value)}
                      description="Who is the target audience for this idea?"
                      
                    />
                    
                    <Input
                      label="Client List"
                      type="text"
                      placeholder="List the set of clients you have in mind"
                      value={formData.clientList}
                      onChange={(e) => handleInputChange('clientList', e.target.value)}
                      description="This helps to understand sectors and characteristics of clients that fit the profile of the market"
                      
                    />

                    {/* Industry Ranking - Now Collapsible */}
                    <CollapsibleSection
                      title="Industry Ranking"
                      description="Rank the industries this idea is most applicable to (from most to least)"
                      isExpanded={expandedSections.industryRanking}
                      onToggle={() => toggleSection('industryRanking')}
                    >
                      <DragDropRanking
                        items={industryRanking}
                        onItemsChange={setIndustryRanking}
                      />
                    </CollapsibleSection>
                  </div>
                </FormSection>

                {/* Solution Details */}
                <FormSection
                  title="Solution Details"
                  description="Provide detailed information about your proposed solution"
                >
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Solution Description <span className="text-destructive">*</span>
                      </label>
                      <textarea
                        placeholder="Describe your proposed solution in detail. How will it work and what specific steps are involved?"
                        value={formData.solution}
                        onChange={(e) => handleInputChange('solution', e.target.value)}
                        rows={6}
                        className={`w-full px-3 py-2 border rounded-md text-sm transition-smooth resize-none ${
                          errors.solution 
                            ? 'border-destructive focus:border-destructive focus:ring-destructive/20' : 'border-border focus:border-primary focus:ring-primary/20'
                        } focus:outline-none focus:ring-2`}
                      />
                      {errors.solution && (
                        <p className="text-sm text-destructive mt-1">{errors.solution}</p>
                      )}
                      <CharacterCounter 
                        current={formData.solution.length} 
                        max={1500} 
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Unique Value Proposition <span className="text-destructive">*</span>
                      </label>
                      <textarea
                        placeholder="What makes your idea unique? What specific value will it bring to the organization that current solutions don't provide?"
                        value={formData.uniqueValueProposition}
                        onChange={(e) => handleInputChange('uniqueValueProposition', e.target.value)}
                        rows={4}
                        className={`w-full px-3 py-2 border rounded-md text-sm transition-smooth resize-none ${
                          errors.uniqueValueProposition 
                            ? 'border-destructive focus:border-destructive focus:ring-destructive/20' : 'border-border focus:border-primary focus:ring-primary/20'
                        } focus:outline-none focus:ring-2`}
                      />
                      {errors.uniqueValueProposition && (
                        <p className="text-sm text-destructive mt-1">{errors.uniqueValueProposition}</p>
                      )}
                      <CharacterCounter 
                        current={formData.uniqueValueProposition.length} 
                        max={1000} 
                        className="mt-2"
                      />
                    </div>

                    {/* Current Solutions - now a textbox */}
                    <Input
                      label="Current Solutions"
                      type="text"
                      placeholder="Describe current solutions that exist for this problem"
                      value={formData.currentSolutions}
                      onChange={(e) => handleInputChange('currentSolutions', e.target.value)}
                      error={errors.currentSolutions}
                      description="What solutions currently exist for this problem?"
                      required
                    />

                    {/* Clear Metric - now a textbox */}
                    <Input
                      label="Clear Metric"
                      type="text"
                      placeholder="Define how success will be measured"
                      value={formData.clearMetric}
                      onChange={(e) => handleInputChange('clearMetric', e.target.value)}
                      error={errors.clearMetric}
                      description="How will success be measured?"
                      required
                    />
                  </div>
                </FormSection>

                {/* Business Details Section */}
                {/* <FormSection
                  title="Business Details"
                  description="Provide business-related information about your idea"
                >
                  <div className="space-y-4">
                    <Select
                      label="Size of the Prize"
                      placeholder="Select expected value range"
                      options={sizeOfPrizeOptions}
                      value={formData.sizeOfPrize}
                      onChange={(value) => handleInputChange('sizeOfPrize', value)}
                      error={errors.sizeOfPrize}
                      description="What is the expected financial impact or value of this idea?"
                      required
                    />

                    <Select
                      label="Have you already sold this to a client?"
                      placeholder="Select yes or no"
                      options={yesNoOptions}
                      value={formData.soldToClient}
                      onChange={(value) => handleInputChange('soldToClient', value)}
                      error={errors.soldToClient}
                      required
                    />

                    // Conditional client fee input *
                    {formData.soldToClient === 'yes' && (
                      <Input
                        label="Client Fee"
                        type="text"
                        placeholder="Enter the fee amount received from the client"
                        value={formData.clientFee}
                        onChange={(e) => handleInputChange('clientFee', e.target.value)}
                        error={errors.clientFee}
                        description="How much were the fees received from the client?"
                        required
                      />
                    )}

                    <Select
                      label="Current Development Stage"
                      placeholder="Select development stage"
                      options={developmentStageOptions}
                      value={formData.developmentStage}
                      onChange={(value) => handleInputChange('developmentStage', value)}
                      error={errors.developmentStage}
                      description="What stage is your idea currently at?"
                      required
                    />

                    <Input
                      label="Funding Requirements"
                      type="text"
                      placeholder="Describe the funding needed for this idea"
                      value={formData.fundingRequirements}
                      onChange={(e) => handleInputChange('fundingRequirements', e.target.value)}
                      error={errors.fundingRequirements}
                      description="What funding or resources are needed to implement this idea?"
                      required
                    />

                    <Input
                      label="Competitor Analysis"
                      type="text"
                      placeholder="Describe the competitive landscape"
                      value={formData.competitorAnalysis}
                      onChange={(e) => handleInputChange('competitorAnalysis', e.target.value)}
                      error={errors.competitorAnalysis}
                      description="Who are the main competitors and how does your idea compare?"
                      required
                    />

                    <Input
                      label="Who else have you spoken to about this idea?"
                      type="text"
                      placeholder="List people or groups you have discussed this idea with"
                      value={formData.spokeToOthers}
                      onChange={(e) => handleInputChange('spokeToOthers', e.target.value)}
                      error={errors.spokeToOthers}
                      description="Include colleagues, partners, or external consultants"
                      required
                    />

                    <Select
                      label="Has this idea been submitted to any other groups?"
                      placeholder="Select yes or no"
                      options={yesNoOptions}
                      value={formData.submittedToOtherGroups}
                      onChange={(value) => handleInputChange('submittedToOtherGroups', value)}
                      error={errors.submittedToOtherGroups}
                      description="Have you submitted this idea to other departments or organizations?"
                      required
                    />
                  </div>
                </FormSection> */}

<FormSection
  title="Business Details"
  description="Provide business-related information about your idea"
>
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {/* Row 1 */}
    <Select
      label="Size of the Prize"
      placeholder="Select expected value range"
      options={sizeOfPrizeOptions}
      value={formData.sizeOfPrize}
      onChange={(value) => handleInputChange('sizeOfPrize', value)}
      error={errors.sizeOfPrize}
      description="What is the expected financial impact or value of this idea?"
      required
    />

    <Select
      label="Current Development Stage"
      placeholder="Select development stage"
      options={developmentStageOptions}
      value={formData.developmentStage}
      onChange={(value) => handleInputChange('developmentStage', value)}
      error={errors.developmentStage}
      description="What stage is your idea currently at?"
      required
    />

    <Select
      label="Have you already sold this to a client?"
      placeholder="Select yes or no"
      options={yesNoOptions}
      value={formData.soldToClient}
      onChange={(value) => handleInputChange('soldToClient', value)}
      error={errors.soldToClient}
      required
    />

    {/* Row 2 - Conditional field next to parent */}
    {formData.soldToClient === 'yes' && (
      <Input
        label="Client Fee"
        type="text"
        placeholder="Enter the fee amount received from the client"
        value={formData.clientFee}
        onChange={(e) => handleInputChange('clientFee', e.target.value)}
        error={errors.clientFee}
        description="How much were the fees received from the client?"
        required
        className="lg:col-span-1"
      />
    )}

    {/* Row 3 */}
    <Input
      label="Funding Requirements"
      type="text"
      placeholder="Describe the funding needed for this idea"
      value={formData.fundingRequirements}
      onChange={(e) => handleInputChange('fundingRequirements', e.target.value)}
      error={errors.fundingRequirements}
      description="What funding or resources are needed to implement this idea?"
      required
      className="lg:col-span-2"
    />

    <Select
      label="Has this idea been submitted to any other groups?"
      placeholder="Select yes or no"
      options={yesNoOptions}
      value={formData.submittedToOtherGroups}
      onChange={(value) => handleInputChange('submittedToOtherGroups', value)}
      error={errors.submittedToOtherGroups}
      description="Have you submitted this idea to other departments or organizations?"
      required
    />

    {/* Row 4 */}
    <Input
      label="Who else have you spoken to about this idea?"
      type="text"
      placeholder="List people or groups you have discussed this idea with"
      value={formData.spokeToOthers}
      onChange={(e) => handleInputChange('spokeToOthers', e.target.value)}
      error={errors.spokeToOthers}
      description="Include colleagues, partners, or external consultants"
      required
      className="lg:col-span-2"
    />

    {/* Row 5 */}
    <Input
      label="Competitor Analysis"
      type="text"
      placeholder="Describe the competitive landscape"
      value={formData.competitorAnalysis}
      onChange={(e) => handleInputChange('competitorAnalysis', e.target.value)}
      error={errors.competitorAnalysis}
      description="Who are the main competitors and how does your idea compare?"
      required
      className="lg:col-span-3"
    />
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
                      <li>The idea becomes part of the company's innovation pipeline</li>
                      <li>You may be contacted for further clarification or collaboration</li>
                      <li>The company reserves the right to implement or modify the idea</li>
                      <li>You will be credited for your contribution if the idea is implemented</li>
                    </ul>
                  </div>
                  
                  <Checkbox
                    label="I agree to the terms and conditions"
                    checked={formData.agreeToTerms}
                    onChange={(e) => handleInputChange('agreeToTerms', e.target.checked)}
                    error={errors.agreeToTerms}
                    required
                  />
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
                      onClick={() => {
                        setAutoSaveStatus('saving');
                        setTimeout(() => {
                          setAutoSaveStatus('saved');
                          setLastSaved(new Date().toLocaleTimeString());
                        }, 1000);
                      }}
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

            {/* Help Panel 
            <div className="lg:col-span-4">
              <div className="sticky top-24">
                <HelpPanel />
              </div>
            </div>
            */}
          </div>
        </div>
      </main>
    </div>
  );
};

export default SubmitIdeaPage;