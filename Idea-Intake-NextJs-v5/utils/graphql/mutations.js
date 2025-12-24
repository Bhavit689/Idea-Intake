import { gql } from '@apollo/client';

export const SUBMIT_IDEA_MUTATION = gql`
  mutation SubmitIdea($data: IdeaInput!) {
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
      sponsorStatus
      sponsorNames
      oneSentenceSummary
      problemStatement
      serviceLine
      targetAudience
      clientList
      solution
      uniqueValueProposition
      currentSolutions
      clearMetric
      sizeOfPrize
      soldToClient
      clientFee
      developmentStage
      fundingRequirements
      competitorAnalysis
      spokeToOthers
      submittedToOtherGroups
      supportingDocs {
        documentId
        name
        url
        mime
        size
      }
    }
  }
`;
