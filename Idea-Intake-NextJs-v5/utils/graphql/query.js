import { gql } from '@apollo/client';
const GET_IDEAS = gql`
  query GetIdeas {
    ideas(sort: "createdAt:desc", pagination: { limit: 10 }) {              
          documentId      
          title
          businessArea
          ideaStatus
          priority
          createdAt
          oneSentenceSummary
    }
  }
`;