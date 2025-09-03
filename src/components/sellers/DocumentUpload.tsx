import React, { useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  DocumentArrowUpIcon,
  PhotoIcon,
  DocumentTextIcon,
  XMarkIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  EyeIcon,
  ArrowDownTrayIcon
} from '@heroicons/react/24/outline';

interface DocumentUploadProps {
  sellerType?: 'BUSINESS' | 'INDIVIDUAL';
  documents: File[];
  onChange: (documents: File[]) => void;
  onError?: (error: string) => void;
  maxFiles?: number;
  maxFileSize?: number; // in bytes
}

const DocumentUpload: React.FC<DocumentUploadProps> = ({
  sellerType = 'INDIVIDUAL',
  documents,
  onChange,
  onError,
  maxFiles = 5,
  maxFileSize = 10 * 1024 * 1024 // 10MB
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<{ [key: string]: number }>({});
  const [errors, setErrors] = useState<string[]>([]);

  // Required documents based on seller type
  const requiredDocuments = {
    BUSINESS: [
      {
        id: 'business-license',
        title: 'Business License',
        description: 'Official business registration document',
        required: true,
        formats: ['PDF', 'JPG', 'PNG'],
        icon: DocumentTextIcon
      },
      {
        id: 'tax-id',
        title: 'Tax ID Document',
        description: 'EIN certificate or tax registration',
        required: true,
        formats: ['PDF', 'JPG', 'PNG'],
        icon: DocumentTextIcon
      },
      {
        id: 'bank-statement',
        title: 'Bank Statement',
        description: 'Recent business bank statement (last 3 months)',
        required: false,
        formats: ['PDF'],
        icon: DocumentTextIcon
      }
    ],
    INDIVIDUAL: [
      {
        id: 'photo-id',
        title: 'Photo ID',
        description: 'Driver\'s license, passport, or state ID',
        required: true,
        formats: ['JPG', 'PNG', 'PDF'],
        icon: PhotoIcon
      },
      {
        id: 'bank-statement',
        title: 'Bank Statement',
        description: 'Recent bank statement (last 3 months)',
        required: false,
        formats: ['PDF'],
        icon: DocumentTextIcon
      }
    ]
  };

  const currentRequiredDocs = requiredDocuments[sellerType];

  // File validation
  const validateFile = (file: File): string | null => {
    if (file.size > maxFileSize) {
      return `File ${file.name} is too large. Maximum size is ${maxFileSize / 1024 / 1024}MB.`;
    }

    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
    if (!allowedTypes.includes(file.type)) {
      return `File ${file.name} has an unsupported format. Please upload PDF, JPG, or PNG files.`;
    }

    return null;
  };

  // Handle file selection
  const handleFiles = useCallback((newFiles: FileList) => {
    const fileArray = Array.from(newFiles);
    const validFiles: File[] = [];
    const newErrors: string[] = [];

    // Check total file limit
    if (documents.length + fileArray.length > maxFiles) {
      newErrors.push(`You can only upload a maximum of ${maxFiles} files.`);
      setErrors(newErrors);
      onError?.(newErrors[0]);
      return;
    }

    // Validate each file
    fileArray.forEach(file => {
      const error = validateFile(file);
      if (error) {
        newErrors.push(error);
      } else {
        validFiles.push(file);
      }
    });

    if (newErrors.length > 0) {
      setErrors(newErrors);
      onError?.(newErrors[0]);
      return;
    }

    // Simulate upload progress
    validFiles.forEach(file => {
      const fileId = `${file.name}-${file.lastModified}`;
      setUploadProgress(prev => ({ ...prev, [fileId]: 0 }));
      
      // Simulate progress
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 30;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          setUploadProgress(prev => {
            const updated = { ...prev };
            delete updated[fileId];
            return updated;
          });
        }
        setUploadProgress(prev => ({ ...prev, [fileId]: progress }));
      }, 200);
    });

    onChange([...documents, ...validFiles]);
    setErrors([]);
  }, [documents, maxFiles, onChange, onError]);

  // Drag and drop handlers
  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files) {
      handleFiles(e.dataTransfer.files);
    }
  }, [handleFiles]);

  // Remove file
  const removeFile = useCallback((index: number) => {
    const newDocuments = documents.filter((_, i) => i !== index);
    onChange(newDocuments);
  }, [documents, onChange]);

  // Format file size
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Get file icon
  const getFileIcon = (file: File) => {
    if (file.type.startsWith('image/')) {
      return PhotoIcon;
    }
    return DocumentTextIcon;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="flex items-center justify-center mb-3">
          <div className="p-3 bg-blue-100 rounded-full">
            <DocumentArrowUpIcon className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        <h3 className="text-xl font-semibold text-slate-900 mb-2">Document Verification</h3>
        <p className="text-slate-600">
          Upload your documents to verify your {sellerType.toLowerCase()} account
        </p>
      </div>

      {/* Required Documents Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
        <div className="flex items-start gap-3 mb-4">
          <InformationCircleIcon className="w-6 h-6 text-blue-500 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-blue-900 mb-2">Required Documents</h4>
            <p className="text-blue-700 text-sm mb-4">
              Please upload the following documents to complete your verification:
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentRequiredDocs.map((doc) => {
            const Icon = doc.icon;
            return (
              <div 
                key={doc.id} 
                className="bg-white rounded-lg p-4 border border-blue-200"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h5 className="font-medium text-slate-900">{doc.title}</h5>
                      {doc.required && (
                        <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full">
                          Required
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-600 mb-2">{doc.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {doc.formats.map((format) => (
                        <span 
                          key={format}
                          className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded"
                        >
                          {format}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* File Upload Area */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className={`
          relative border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300
          ${dragActive 
            ? 'border-blue-500 bg-blue-50' 
            : 'border-slate-300 hover:border-slate-400 bg-slate-50 hover:bg-slate-100'
          }
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          type="file"
          multiple
          accept=".pdf,.jpg,.jpeg,.png"
          onChange={(e) => e.target.files && handleFiles(e.target.files)}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />

        <div className="space-y-4">
          <div className="flex justify-center">
            <motion.div
              animate={{ 
                scale: dragActive ? 1.1 : 1,
                rotate: dragActive ? 5 : 0 
              }}
              className={`
                p-4 rounded-full transition-colors duration-300
                ${dragActive ? 'bg-blue-200' : 'bg-slate-200'}
              `}
            >
              <DocumentArrowUpIcon className={`
                w-8 h-8 transition-colors duration-300
                ${dragActive ? 'text-blue-600' : 'text-slate-500'}
              `} />
            </motion.div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-slate-900 mb-2">
              {dragActive ? 'Drop your files here' : 'Upload Documents'}
            </h4>
            <p className="text-slate-600 mb-4">
              Drag and drop your files here, or click to select files
            </p>
            <div className="flex flex-wrap justify-center gap-2 text-xs text-slate-500">
              <span className="bg-slate-200 px-2 py-1 rounded">PDF</span>
              <span className="bg-slate-200 px-2 py-1 rounded">JPG</span>
              <span className="bg-slate-200 px-2 py-1 rounded">PNG</span>
              <span className="bg-slate-200 px-2 py-1 rounded">Max {maxFileSize / 1024 / 1024}MB</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Error Display */}
      <AnimatePresence>
        {errors.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-red-50 border border-red-200 rounded-lg p-4"
          >
            <div className="flex items-start gap-3">
              <ExclamationTriangleIcon className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium text-red-800 mb-2">Upload Errors</h4>
                <ul className="text-red-700 text-sm space-y-1">
                  {errors.map((error, index) => (
                    <li key={index}>• {error}</li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => setErrors([])}
                className="ml-auto p-1 text-red-400 hover:text-red-600"
              >
                <XMarkIcon className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Uploaded Files */}
      <AnimatePresence>
        {documents.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            <h4 className="font-semibold text-slate-900">Uploaded Documents ({documents.length})</h4>
            
            <div className="grid grid-cols-1 gap-4">
              {documents.map((file, index) => {
                const FileIcon = getFileIcon(file);
                const fileId = `${file.name}-${file.lastModified}`;
                const progress = uploadProgress[fileId];
                const isUploading = typeof progress === 'number' && progress < 100;
                const isComplete = !isUploading;

                return (
                  <motion.div
                    key={`${file.name}-${index}`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="bg-white border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`
                        p-3 rounded-lg
                        ${isComplete ? 'bg-green-100' : 'bg-slate-100'}
                      `}>
                        {isComplete ? (
                          <CheckCircleIcon className="w-6 h-6 text-green-600" />
                        ) : (
                          <FileIcon className="w-6 h-6 text-slate-500" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h5 className="font-medium text-slate-900 truncate pr-2">
                            {file.name}
                          </h5>
                          <div className="flex items-center gap-2">
                            {isComplete && (
                              <>
                                <button
                                  type="button"
                                  className="p-1 text-slate-400 hover:text-slate-600 transition-colors"
                                  title="View document"
                                >
                                  <EyeIcon className="w-4 h-4" />
                                </button>
                                <button
                                  type="button"
                                  className="p-1 text-slate-400 hover:text-slate-600 transition-colors"
                                  title="Download document"
                                >
                                  <ArrowDownTrayIcon className="w-4 h-4" />
                                </button>
                              </>
                            )}
                            <button
                              type="button"
                              onClick={() => removeFile(index)}
                              className="p-1 text-red-400 hover:text-red-600 transition-colors"
                              title="Remove document"
                            >
                              <XMarkIcon className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-slate-500">
                            {formatFileSize(file.size)}
                          </span>
                          {isComplete && (
                            <span className="text-sm text-green-600 font-medium">
                              Uploaded ✓
                            </span>
                          )}
                        </div>

                        {/* Progress Bar */}
                        {isUploading && (
                          <div className="mt-2">
                            <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                              <span>Uploading...</span>
                              <span>{Math.round(progress)}%</span>
                            </div>
                            <div className="w-full bg-slate-200 rounded-full h-2">
                              <motion.div
                                className="bg-blue-600 h-2 rounded-full"
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 0.3 }}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Upload Guidelines */}
      <div className="bg-slate-50 rounded-xl p-6">
        <h4 className="font-semibold text-slate-900 mb-4">Upload Guidelines</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-600">
          <div>
            <h5 className="font-medium text-slate-800 mb-2">Document Quality</h5>
            <ul className="space-y-1">
              <li>• Clear, readable images</li>
              <li>• All corners visible</li>
              <li>• No glare or shadows</li>
              <li>• High resolution (minimum 300 DPI)</li>
            </ul>
          </div>
          <div>
            <h5 className="font-medium text-slate-800 mb-2">Security & Privacy</h5>
            <ul className="space-y-1">
              <li>• Documents are encrypted in transit</li>
              <li>• Stored securely with bank-level security</li>
              <li>• Used only for account verification</li>
              <li>• Never shared with third parties</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Help Section */}
      <div className="text-center">
        <p className="text-sm text-slate-500 mb-2">Having trouble uploading documents?</p>
        <div className="flex items-center justify-center gap-4">
          <button className="text-blue-600 hover:underline text-sm font-medium">
            View Upload Guide
          </button>
          <span className="text-slate-300">|</span>
          <button className="text-blue-600 hover:underline text-sm font-medium">
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
};

export default DocumentUpload;