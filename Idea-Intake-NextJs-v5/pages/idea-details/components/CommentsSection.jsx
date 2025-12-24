import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

export const createReviewFeedback = async (reviewData) => {
  const response = await fetch('http://localhost:1337/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query: `
        mutation CreateReviewFeedback($data: ReviewFeedbackInput!) {
          createReviewFeedback(data: $data) {
            name
            email
            feedback
            rating
            idea {
              documentId
            }
          }
        }
      `,
      variables: {
        data: {
          name: reviewData.name,
          email: reviewData.email,
          feedback: reviewData.feedback,
          rating: reviewData.rating,
          idea: reviewData.idea,
        },
      },
    }),
  });

  const json = await response.json();

  if (json.errors) {
    console.error("GraphQL Error:", json.errors);
    throw new Error(json.errors[0].message);
  }

  return json.data.createReviewFeedback;
};





const CommentsSection = ({ comments, onAddComment, ideaId }) => {
  const [newComment, setNewComment] = useState('');
  const [rating, setRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [userName, setUserName] = useState("");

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

  const handleSubmitComment = async (e) => {
  e.preventDefault();
  if (!newComment.trim()) return;

  setIsSubmitting(true);

  const comment = {
    name: userName || "Guest",
    email: userEmail || "test@test.com",
    feedback: newComment,
    rating: rating,
    idea: ideaId, // make sure this is passed to the component
  };

  try {
    

    if (savedComment) {
      onAddComment({
        id: savedComment.id,
        name: comment.name,
        email: comment.email,
        feedback: comment.feedback,
        rating: comment.rating,
        idea: comment.idea,
        timestamp: new Date().toLocaleString(),
      });
      const savedComment = await createReviewFeedback(comment);
      setNewComment('');
      setRating(0);
    }
  } catch (error) {
    console.error("Failed to submit comment:", error);
  } finally {
    setIsSubmitting(false);
  }
};



  const renderStars = (currentRating, interactive = false, onStarClick = null) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => interactive && onStarClick && onStarClick(star)}
            className={`${interactive ? 'cursor-pointer hover:scale-110' : 'cursor-default'} transition-transform`}
            disabled={!interactive}
          >
            <Icon
              name="Star"
              size={16}
              className={star <= currentRating ? 'text-warning fill-current' : 'text-muted-foreground'}
            />
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
      <h2 className="text-xl font-semibold text-foreground mb-6 flex items-center">
        <Icon name="MessageSquare" size={20} className="mr-2" />
        Comments & Feedback ({comments.length})
      </h2>

      {/* Add Comment Form */}
      <form onSubmit={handleSubmitComment} className="mb-8 p-4 bg-muted/30 rounded-lg border border-border">
        <div className="mb-4">
          <label className="block text-sm font-medium text-foreground mb-2">
            Add your feedback
          </label>
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Share your thoughts on this idea..."
            className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
            rows={4}
            required
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center space-x-3">
            <span className="text-sm font-medium text-foreground">Rating:</span>
            {renderStars(rating, true, setRating)}
          </div>

          <Button
            type="submit"
            variant="default"
            loading={isSubmitting}
            disabled={!newComment.trim()}
            iconName="Send"
            iconPosition="right"
            iconSize={14}
          >
            Post Comment
          </Button>
        </div>
      </form>

      {/* Comments List */}
      <div className="space-y-6">
        {comments.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="MessageSquare" size={48} className="mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No comments yet. Be the first to share your feedback!</p>
          </div>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="border-b border-border pb-6 last:border-b-0 last:pb-0">
              <div className="flex items-start space-x-4">
                <Image
                  src=""
                  alt={comment.name}
                  className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                />

                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                    <div className="flex items-center space-x-2">
                      <p className="text-sm font-medium text-foreground">{comment.name}</p>
                      <span className="text-xs text-muted-foreground">•</span>
                      <p className="text-xs text-muted-foreground">{comment.email}</p>
                    </div>

                    <div className="flex items-center space-x-3">
                      {comment.rating > 0 && renderStars(comment.rating)}
                      <p className="text-xs text-muted-foreground">{comment.timestamp}</p>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                    {comment.content}                    
                  </p>

                  <div className="flex items-center space-x-4">
                    <Button variant="ghost" size="sm" iconName="ThumbsUp" iconSize={14}>
                      Helpful
                    </Button>
                    <Button variant="ghost" size="sm" iconName="MessageSquare" iconSize={14}>
                      Reply
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CommentsSection;