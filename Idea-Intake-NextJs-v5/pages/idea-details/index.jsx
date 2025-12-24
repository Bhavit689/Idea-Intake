'use client'; // Working version

import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Breadcrumb from '../../components/ui/Breadcrumb';
import Header from '../../components/ui/Header';
import IdeaHeader from './components/IdeaHeader';
import IdeaContent from './components/IdeaContent';
import AttachedDocuments from './components/AttachedDocuments';
import CommentsSection from './components/CommentsSection';
import { useQuery, gql } from '@apollo/client';
import StatusHistory from './components/StatusHistory';

const GET_IDEA_BY_DOCUMENT_ID = gql`
  query GetIdeaByDocumentId($documentId: ID!) {
    ideas(filters: { documentId: { eq: $documentId } }) {
      documentId
      title
      name
      email
      businessArea
      ideaStatus
      priority
      createdAt
      ideaDescription
      problemStatement
      solution
      uniqueValueProposition
      serviceLine
      sponsorNames
      clearMetric
      budgetApproved
      areaOfTechincalExploration
      clientFee
      clientList
      competitorAnalysis
      completeTime
      coreConcepts
      updatedAt
      targetAudience
      currentSolutions
      expectedOutcomue
      fundingRequirements
      oneSentenceSummary
      publishedAt
      sizeOfPrize
      soldToClient
      spokeToOthers
      sponsorStatus
      startTime
      submittedToOtherGroups
      dataRequire
      developmentStage
      supportingDocs {
        documentId
        name
        alternativeText
        caption
        width
        height
        formats
        hash
        ext
        mime
        size
        url
        previewUrl
        provider
        provider_metadata
        createdAt
        updatedAt
        publishedAt
      }
      supportingUrls
    }
  }
`;

export const GET_FEEDBACK_BY_IDEA_DOCUMENT_ID = gql`
  query GetFeedbackByIdeaDocumentId($ideaDocumentId: ID!) {
    reviewFeedbacks(filters: { idea: { documentId: { eq: $ideaDocumentId } } }) {
      name
      email
      feedback
      rating
      createdAt
      idea {
        documentId
      }
    }
  }
`;

const formatDateWithComma = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    if (isNaN(date)) return ''; // Handle invalid date
    const day = date.toLocaleString('en-IN', { day: '2-digit' });
    const month = date.toLocaleString('en-IN', { month: 'short' });
    const year = date.toLocaleString('en-IN', { year: 'numeric' });
 
    return `${day} ${month}, ${year}`;
  };

const IdeaDetails = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [ideaId, setIdeaId] = useState(null);

  const [idea, setIdea] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const id = searchParams.get('id');
    if (id) {
      setIdeaId(id);
    }
  }, [searchParams]);

  const { data, loading: queryLoading, error } = useQuery(GET_IDEA_BY_DOCUMENT_ID, {
    variables: { documentId: ideaId ?? '' },
    skip: !ideaId,
  });

  const ideass = data?.ideas?.[0];

  const { data: feedbackData, loading: feedbackLoading } = useQuery(GET_FEEDBACK_BY_IDEA_DOCUMENT_ID, {
  variables: { ideaDocumentId: ideaId },
  skip: !ideaId,
});



  useEffect(() => {
    const loadIdeaDetails = async () => {
      setLoading(true);
      //await new Promise(resolve => setTimeout(resolve, 1000));

      setIdea(ideass);

      // Transform feedback data into the structure your CommentsSection expects
      const formattedComments = feedbackData?.reviewFeedbacks?.map((fb) => ({
        //id: fb.id,
        name: fb.name,
        avatar: '', // you can assign default avatar here
        role: 'User',
        content: fb.feedback,
        rating: fb.rating,
        timestamp: formatDateWithComma(fb.createdAt),
        replies: []
      })) ?? [];
      setComments(formattedComments);
      setLoading(false);
    };

    loadIdeaDetails();
  }, [ideaId, feedbackData]);


  

  // useEffect(() => {
  //   const loadIdeaDetails = async () => {
  //     setLoading(true);
  //     await new Promise(resolve => setTimeout(resolve, 1000));

  //     setIdea(ideass);
  //     //setComments(mockComments);
  //     setLoading(false);
  //   };
  //   loadIdeaDetails();
  // }, [ideaId]);


  const handleAddComment = (newComment) => {
    setComments(prev => [newComment, ...prev]);
  };

  const breadcrumbItems = [
    { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
    { label: 'Browse Ideas', path: '/browse-ideas', icon: 'Search' },
    { label: 'Idea Details', path: '/idea-details', icon: 'FileText', current: true }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-16">
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="flex items-center justify-center min-h-[400px]">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                <p className="text-muted-foreground">Loading idea details...</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!idea) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-16">
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="text-center py-12">
              <h1 className="text-2xl font-semibold text-foreground mb-4">Idea Not Found</h1>
              <p className="text-muted-foreground mb-6">The idea you're looking for doesn't exist or has been removed.</p>
              <button
                onClick={() => router.push('/browse-ideas')}
                className="text-primary hover:underline"
              >
                Browse all ideas
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <Breadcrumb customItems={breadcrumbItems} />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <IdeaHeader idea={idea} />
              <IdeaContent idea={idea} />
              <AttachedDocuments documents={idea?.supportingDocs} />
              <CommentsSection
                comments={comments}
                onAddComment={handleAddComment}
                ideaId={ideaId}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default IdeaDetails;
