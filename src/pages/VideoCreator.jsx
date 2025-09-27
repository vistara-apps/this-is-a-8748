import React, { useState } from 'react';
import { 
  Upload, 
  Play, 
  Download, 
  Settings, 
  Palette, 
  Type, 
  Music,
  Image as ImageIcon,
  Video,
  Sparkles,
  Clock,
  Check
} from 'lucide-react';
import { TemplateSelector } from '../components/TemplateSelector';
import { MediaUploader } from '../components/MediaUploader';

export function VideoCreator() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [uploadedAssets, setUploadedAssets] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedVideo, setGeneratedVideo] = useState(null);

  const steps = [
    { id: 1, name: 'Template', icon: Palette },
    { id: 2, name: 'Assets', icon: Upload },
    { id: 3, name: 'Customize', icon: Settings },
    { id: 4, name: 'Generate', icon: Sparkles },
  ];

  const handleGenerate = () => {
    setIsGenerating(true);
    // Simulate video generation
    setTimeout(() => {
      setIsGenerating(false);
      setGeneratedVideo({
        url: 'https://example.com/generated-video.mp4',
        thumbnail: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop',
        duration: '0:45',
        size: '15.2 MB'
      });
    }, 3000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-dark-text mb-2">AI Video Creator</h1>
        <p className="text-dark-text-secondary">Create professional videos in minutes with AI assistance</p>
      </div>

      {/* Progress Steps */}
      <div className="flex justify-center">
        <nav className="flex space-x-4" aria-label="Progress">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.id}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${
                  step.id === currentStep
                    ? 'bg-primary/20 text-cyan-400'
                    : step.id < currentStep
                    ? 'bg-green-400/20 text-green-400'
                    : 'bg-dark-border text-dark-text-secondary'
                }`}
              >
                {step.id < currentStep ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <Icon className="w-5 h-5" />
                )}
                <span className="font-medium">{step.name}</span>
              </div>
            );
          })}
        </nav>
      </div>

      {/* Step Content */}
      <div className="card">
        {currentStep === 1 && (
          <div>
            <h2 className="text-xl font-semibold text-dark-text mb-6">Choose a Template</h2>
            <TemplateSelector
              selectedTemplate={selectedTemplate}
              onSelectTemplate={setSelectedTemplate}
            />
            <div className="flex justify-end mt-6">
              <button
                onClick={() => setCurrentStep(2)}
                disabled={!selectedTemplate}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div>
            <h2 className="text-xl font-semibold text-dark-text mb-6">Upload Your Assets</h2>
            <MediaUploader
              uploadedAssets={uploadedAssets}
              onAssetsChange={setUploadedAssets}
            />
            <div className="flex justify-between mt-6">
              <button
                onClick={() => setCurrentStep(1)}
                className="btn-secondary"
              >
                Back
              </button>
              <button
                onClick={() => setCurrentStep(3)}
                className="btn-primary"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div>
            <h2 className="text-xl font-semibold text-dark-text mb-6">Customize Your Video</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Preview */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-dark-text">Preview</h3>
                <div className="aspect-video bg-dark-bg rounded-lg border border-dark-border flex items-center justify-center">
                  <div className="text-center">
                    <Play className="w-16 h-16 text-cyan-400 mx-auto mb-4" />
                    <p className="text-dark-text-secondary">Preview will appear here</p>
                  </div>
                </div>
              </div>

              {/* Customization Panel */}
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-dark-text mb-2">
                    Title Text
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:border-cyan-400 focus:outline-none"
                    placeholder="Enter your video title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-dark-text mb-2">
                    Subtitle
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:border-cyan-400 focus:outline-none"
                    placeholder="Enter subtitle"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-dark-text mb-2">
                    Color Scheme
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {['bg-blue-500', 'bg-purple-500', 'bg-green-500', 'bg-red-500'].map((color, index) => (
                      <div
                        key={index}
                        className={`h-12 ${color} rounded-lg cursor-pointer border-2 border-transparent hover:border-cyan-400`}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-dark-text mb-2">
                    Music Track
                  </label>
                  <select className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:border-cyan-400 focus:outline-none">
                    <option>Upbeat Corporate</option>
                    <option>Cinematic Drama</option>
                    <option>Ambient Tech</option>
                    <option>No Music</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex justify-between mt-6">
              <button
                onClick={() => setCurrentStep(2)}
                className="btn-secondary"
              >
                Back
              </button>
              <button
                onClick={() => setCurrentStep(4)}
                className="btn-primary"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {currentStep === 4 && (
          <div className="text-center">
            <h2 className="text-xl font-semibold text-dark-text mb-6">Generate Your Video</h2>
            
            {!isGenerating && !generatedVideo && (
              <div className="space-y-6">
                <div className="max-w-md mx-auto">
                  <div className="aspect-video bg-dark-bg rounded-lg border border-dark-border flex items-center justify-center mb-4">
                    <Video className="w-16 h-16 text-cyan-400" />
                  </div>
                  <p className="text-dark-text-secondary mb-6">
                    Ready to generate your video? This process typically takes 2-3 minutes.
                  </p>
                </div>
                <button
                  onClick={handleGenerate}
                  className="btn-primary animate-pulse-glow"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Generate Video
                </button>
              </div>
            )}

            {isGenerating && (
              <div className="space-y-6">
                <div className="max-w-md mx-auto">
                  <div className="aspect-video bg-dark-bg rounded-lg border border-dark-border flex items-center justify-center mb-4">
                    <div className="text-center">
                      <div className="animate-spin w-16 h-16 border-4 border-cyan-400 border-t-transparent rounded-full mx-auto mb-4"></div>
                      <p className="text-cyan-400 font-medium">Generating your video...</p>
                    </div>
                  </div>
                  <div className="w-full bg-dark-border rounded-full h-2">
                    <div className="bg-cyan-400 h-2 rounded-full animate-pulse" style={{ width: '60%' }}></div>
                  </div>
                  <p className="text-dark-text-secondary text-sm mt-2">
                    Processing assets and rendering...
                  </p>
                </div>
              </div>
            )}

            {generatedVideo && (
              <div className="space-y-6">
                <div className="max-w-md mx-auto">
                  <div className="aspect-video bg-dark-bg rounded-lg border border-dark-border overflow-hidden mb-4">
                    <img
                      src={generatedVideo.thumbnail}
                      alt="Generated video thumbnail"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-center space-x-4 text-sm text-dark-text-secondary mb-6">
                    <span>{generatedVideo.duration}</span>
                    <span>•</span>
                    <span>{generatedVideo.size}</span>
                  </div>
                </div>
                
                <div className="flex justify-center space-x-4">
                  <button className="btn-secondary flex items-center space-x-2">
                    <Play className="w-5 h-5" />
                    <span>Preview</span>
                  </button>
                  <button className="btn-primary flex items-center space-x-2">
                    <Download className="w-5 h-5" />
                    <span>Download</span>
                  </button>
                </div>
              </div>
            )}

            <div className="flex justify-between mt-8">
              <button
                onClick={() => setCurrentStep(3)}
                className="btn-secondary"
                disabled={isGenerating}
              >
                Back
              </button>
              {generatedVideo && (
                <button
                  onClick={() => {
                    setCurrentStep(1);
                    setSelectedTemplate(null);
                    setUploadedAssets([]);
                    setGeneratedVideo(null);
                  }}
                  className="btn-primary"
                >
                  Create Another
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}