import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const ExportModal = ({ isOpen, onClose, onExport, totalIdeas }) => {
  const [exportFormat, setExportFormat] = useState('csv');
  const [includeFilters, setIncludeFilters] = useState(true);
  const [selectedFields, setSelectedFields] = useState([
    'title',
    'submitter',
    'businessArea',
    'status',
    'priority',
    'submissionDate',
    'summary'
  ]);

  const formatOptions = [
    { value: 'csv', label: 'CSV (.csv)' },
    { value: 'excel', label: 'Excel (.xlsx)' },
    { value: 'json', label: 'JSON (.json)' },
    { value: 'pdf', label: 'PDF Report (.pdf)' }
  ];

  const fieldOptions = [
    { value: 'title', label: 'Title' },
    { value: 'submitter', label: 'Submitter' },
    { value: 'email', label: 'Email' },
    { value: 'businessArea', label: 'Business Area' },
    { value: 'status', label: 'Status' },
    { value: 'priority', label: 'Priority' },
    { value: 'submissionDate', label: 'Submission Date' },
    { value: 'summary', label: 'Summary' },
    { value: 'problemStatement', label: 'Problem Statement' },
    { value: 'solution', label: 'Solution' },
    { value: 'valueProposition', label: 'Value Proposition' },
    { value: 'serviceLine', label: 'Service Line' },
    { value: 'partners', label: 'Partners' }
  ];

  const handleFieldToggle = (field, checked) => {
    if (checked) {
      setSelectedFields([...selectedFields, field]);
    } else {
      setSelectedFields(selectedFields.filter(f => f !== field));
    }
  };

  const handleExport = () => {
    onExport({
      format: exportFormat,
      fields: selectedFields,
      includeFilters
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-lg shadow-elevated w-full max-w-md">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">Export Ideas</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          {/* Export Format */}
          <div>
            <Select
              label="Export Format"
              options={formatOptions}
              value={exportFormat}
              onChange={setExportFormat}
            />
          </div>

          {/* Include Current Filters */}
          <div>
            <Checkbox
              label="Include current filters"
              description={`Export ${totalIdeas} filtered ideas`}
              checked={includeFilters}
              onChange={(e) => setIncludeFilters(e.target.checked)}
            />
          </div>

          {/* Field Selection */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">
              Select Fields to Export
            </label>
            <div className="space-y-2 max-h-48 overflow-y-auto border border-border rounded-md p-3">
              {fieldOptions.map((field) => (
                <Checkbox
                  key={field.value}
                  label={field.label}
                  checked={selectedFields.includes(field.value)}
                  onChange={(e) => handleFieldToggle(field.value, e.target.checked)}
                />
              ))}
            </div>
          </div>

          {/* Export Summary */}
          <div className="bg-muted/50 rounded-md p-3">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Icon name="Info" size={16} />
              <span>
                Exporting {totalIdeas} ideas with {selectedFields.length} fields as {exportFormat.toUpperCase()}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end space-x-3 p-6 border-t border-border">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={handleExport}
            disabled={selectedFields.length === 0}
            iconName="Download"
            iconPosition="left"
          >
            Export
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ExportModal;