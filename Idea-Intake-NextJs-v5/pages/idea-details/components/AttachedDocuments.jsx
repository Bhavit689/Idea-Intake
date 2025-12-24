import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AttachedDocuments = ({ documents }) => {
  if (!documents || documents.length === 0) {
    return null;
  }

  const getFileIcon = (fileName) => {
    const extension = fileName.split('.').pop().toLowerCase();
    switch (extension) {
      case 'pdf':
        return 'FileText';
      case 'doc': case 'docx':
        return 'FileText';
      case 'xls': case 'xlsx':
        return 'FileSpreadsheet';
      case 'ppt': case 'pptx':
        return 'Presentation';
      case 'jpg': case 'jpeg': case 'png': case 'gif':
        return 'Image';
      default:
        return 'File';
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleDownload = async (document) => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL;
    const fileUrl = `${strapiUrl}${document.url}`;

    try {
      const response = await fetch(fileUrl);
      if (!response.ok) {
        console.error("Failed to download:", document.name);
        return;
      }

      const blob = await response.blob();
      const link = window.document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = document.name;
      window.document.body.appendChild(link);
      link.click();
      window.document.body.removeChild(link);
    } catch (error) {
      console.error("Error downloading file:", error);
    }
  };


  const handlePreview = (document) => {
    const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL;
    const fileUrl = `${strapiUrl}${document.url}`;
    window.open(fileUrl, '_blank');
  };

  const formatDateWithComma = (dateString) => {
    if (!dateString) return '';

    const date = new Date(dateString);

    if (isNaN(date)) return ''; // Handle invalid date

    const day = date.toLocaleString('en-IN', { day: '2-digit' });
    const month = date.toLocaleString('en-IN', { month: 'short' });
    const year = date.toLocaleString('en-IN', { year: 'numeric' });

    return `${day} ${month}, ${year}`;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6 shadow-subtle">
      <h2 className="text-xl font-semibold text-foreground mb-6 flex items-center">
        <Icon name="Paperclip" size={20} className="mr-2" />
        Attached Documents ({documents.length})
      </h2>

      <div className="space-y-3">
        {documents.map((document, index) => (
          <div key={index} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border hover:bg-muted/50 transition-smooth">
            <div className="flex items-center space-x-3 flex-1 min-w-0">
              <div className="flex-shrink-0">
                <Icon name={getFileIcon(document.name)} size={20} className="text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{document.name}</p>
                <div className="flex items-center space-x-4 text-xs text-muted-foreground mt-1">
                  <span>{formatFileSize(document.size)}</span>
                  <span>Uploaded {formatDateWithComma(document.updatedAt)}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2 flex-shrink-0 ml-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handlePreview(document)}
                iconName="Eye"
                iconSize={14}
              >
                Preview
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleDownload(document)}
                iconName="Download"
                iconSize={14}
              >
                Download
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AttachedDocuments;