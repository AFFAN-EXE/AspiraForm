import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Switch } from "./ui/switch";
import { Checkbox } from "./ui/checkbox";
import { Progress } from "./ui/progress";
import { useToast } from "../hooks/use-toast";
import { Toaster } from "./ui/toaster";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { ChevronRight, ChevronLeft, ExternalLink, Gift, FileText } from "lucide-react";
import { submitFeedbackForm } from "../utils/mockApi";

const FeedbackForm = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    // Participant Details
    name: "",
    mobile: "",
    email: "",
    college: "",
    yearOfCompletion: "",
    department: "",
    
    // Session Experience
    overallRating: "",
    contentClarity: "",
    engagement: "",
    
    // Learning & Relevance
    aiFamiliarity: "",
    newLearning: "",
    confidence: "",
    
    // Suggestions & Impact
    improvements: "",
    attendMoreSessions: false,
    workshopPreference: "",
    topicInterests: [],
    otherTopic: "",
    additionalComments: "",
    courseInterest: ""
  });

  const steps = [
    { title: "About AspiraSys", key: "about" },
    { title: "Participant Details", key: "participant" },
    { title: "Session Experience", key: "experience" },
    { title: "Learning & Relevance", key: "learning" },
    { title: "Suggestions & Impact", key: "suggestions" }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleTopicInterestChange = (topic, checked) => {
    setFormData(prev => ({
      ...prev,
      topicInterests: checked 
        ? [...prev.topicInterests, topic]
        : prev.topicInterests.filter(t => t !== topic)
    }));
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      await submitFeedbackForm(formData);
      setShowSuccessDialog(true);
      toast({
        title: "Form Submitted Successfully!",
        description: "Thank you for your feedback. Check the popup for your rewards!",
      });
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderAboutSection = () => (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-slate-800 mb-2">About AspiraSys</h1>
        <p className="text-lg text-slate-600 leading-relaxed max-w-4xl mx-auto">
          AspiraSys is a not-for-profit IT Internship Program dedicated to helping IT aspirants build a successful future. 
          We offer free internships in various domains:
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <Card className="border-2 border-emerald-100 bg-emerald-50">
          <CardHeader>
            <CardTitle className="text-emerald-800 text-xl">1-Month Programs</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-emerald-700">
              <li>• AI Generalist</li>
              <li>• AI Digital Media</li>
              <li>• Agentic AI</li>
            </ul>
          </CardContent>
        </Card>
        
        <Card className="border-2 border-blue-100 bg-blue-50">
          <CardHeader>
            <CardTitle className="text-blue-800 text-xl">4-Month Programs</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-blue-700">
              <li>• Full Stack Software Development</li>
              <li>• AI Engineering</li>
              <li>• AI Digital Marketing</li>
            </ul>
          </CardContent>
        </Card>
      </div>
      
      <div className="text-center space-y-4">
        <p className="text-slate-600">
          Website: <a href="https://www.aspirasys.com" target="_blank" rel="noopener noreferrer" 
          className="text-emerald-600 hover:text-emerald-700 font-medium inline-flex items-center gap-1">
            www.aspirasys.com <ExternalLink className="w-4 h-4" />
          </a>
        </p>
        
        <div className="bg-slate-100 rounded-lg p-4 max-w-2xl mx-auto">
          <h4 className="font-semibold text-slate-800 mb-2">Our Address:</h4>
          <p className="text-slate-600">
            10/1 Anaikar Complex, MVB Street, Periyamet, Chennai – 600003
          </p>
        </div>
        
        <Card className="border-2 border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 max-w-3xl mx-auto">
          <CardContent className="pt-6">
            <div className="text-center space-y-3">
              <h3 className="text-xl font-semibold text-amber-800 flex items-center justify-center gap-2">
                <Gift className="w-5 h-5" />
                What You'll Receive After Completing This Form:
              </h3>
              <div className="space-y-2">
                <p className="text-amber-700 flex items-center justify-center gap-2">
                  <span className="bg-emerald-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">1</span>
                  Access to the Prompting Mastery Kit → 
                  <span className="relative inline-block">
                    <span className="text-gray-400">example-learning-platform.com</span>
                    <div className="absolute inset-0 backdrop-blur-sm bg-white/30 rounded flex items-center justify-center">
                      <span className="text-xs text-gray-600 bg-white/80 px-2 py-1 rounded">🔒 Complete form to unlock</span>
                    </div>
                  </span>
                </p>
                <p className="text-amber-700 flex items-center justify-center gap-2">
                  <span className="bg-emerald-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">2</span>
                  <FileText className="w-4 h-4" />
                  A PDF guide with recommended AI tools
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderParticipantDetails = () => (
    <div className="space-y-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-slate-800 text-center mb-6">Participant Details</h2>
      <div className="grid gap-4">
        <div>
          <Label htmlFor="name">Your Name *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
            placeholder="Enter your full name"
            className="mt-1"
          />
        </div>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="mobile">Mobile Number *</Label>
            <Input
              id="mobile"
              value={formData.mobile}
              onChange={(e) => handleInputChange("mobile", e.target.value)}
              placeholder="Enter your mobile number"
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="email">Email ID *</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              placeholder="Enter your email address"
              className="mt-1"
            />
          </div>
        </div>
        
        <div>
          <Label htmlFor="college">College / Institution Name *</Label>
          <Input
            id="college"
            value={formData.college}
            onChange={(e) => handleInputChange("college", e.target.value)}
            placeholder="Enter your college/institution name"
            className="mt-1"
          />
        </div>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="year">Year of Degree Completion *</Label>
            <Select onValueChange={(value) => handleInputChange("yearOfCompletion", value)}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select year" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2024">2024</SelectItem>
                <SelectItem value="2025">2025</SelectItem>
                <SelectItem value="2026">2026</SelectItem>
                <SelectItem value="2027">2027</SelectItem>
                <SelectItem value="2028">2028</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="department">Department *</Label>
            <Input
              id="department"
              value={formData.department}
              onChange={(e) => handleInputChange("department", e.target.value)}
              placeholder="e.g., Computer Science, IT"
              className="mt-1"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderSessionExperience = () => (
    <div className="space-y-8 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-slate-800 text-center mb-6">Session Experience</h2>
      
      <div>
        <Label className="text-base font-medium">Overall, how would you rate this session? *</Label>
        <RadioGroup
          value={formData.overallRating}
          onValueChange={(value) => handleInputChange("overallRating", value)}
          className="flex gap-4 mt-3"
        >
          {[1, 2, 3, 4, 5].map((rating) => (
            <div key={rating} className="flex items-center space-x-2">
              <RadioGroupItem value={rating.toString()} id={`rating-${rating}`} />
              <Label htmlFor={`rating-${rating}`} className="cursor-pointer">{rating}</Label>
            </div>
          ))}
        </RadioGroup>
      </div>
      
      <div>
        <Label className="text-base font-medium">How clear and easy-to-understand was the content? *</Label>
        <RadioGroup
          value={formData.contentClarity}
          onValueChange={(value) => handleInputChange("contentClarity", value)}
          className="mt-3 space-y-2"
        >
          {["Very Clear", "Clear", "Neutral", "Somewhat Unclear", "Unclear"].map((option) => (
            <div key={option} className="flex items-center space-x-2">
              <RadioGroupItem value={option} id={`clarity-${option}`} />
              <Label htmlFor={`clarity-${option}`} className="cursor-pointer">{option}</Label>
            </div>
          ))}
        </RadioGroup>
      </div>
      
      <div>
        <Label className="text-base font-medium">How engaging was the session? *</Label>
        <RadioGroup
          value={formData.engagement}
          onValueChange={(value) => handleInputChange("engagement", value)}
          className="mt-3 space-y-2"
        >
          {["Very Engaging", "Somewhat Engaging", "Neutral", "Less Engaging", "Not Engaging"].map((option) => (
            <div key={option} className="flex items-center space-x-2">
              <RadioGroupItem value={option} id={`engage-${option}`} />
              <Label htmlFor={`engage-${option}`} className="cursor-pointer">{option}</Label>
            </div>
          ))}
        </RadioGroup>
      </div>
    </div>
  );

  const renderLearningRelevance = () => (
    <div className="space-y-8 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-slate-800 text-center mb-6">Learning & Relevance</h2>
      
      <div>
        <Label className="text-base font-medium">How familiar are you with AI tools? *</Label>
        <RadioGroup
          value={formData.aiFamiliarity}
          onValueChange={(value) => handleInputChange("aiFamiliarity", value)}
          className="flex gap-6 mt-3"
        >
          {["Beginner", "Intermediate", "Advanced"].map((level) => (
            <div key={level} className="flex items-center space-x-2">
              <RadioGroupItem value={level} id={`ai-${level}`} />
              <Label htmlFor={`ai-${level}`} className="cursor-pointer">{level}</Label>
            </div>
          ))}
        </RadioGroup>
      </div>
      
      <div>
        <Label htmlFor="newLearning" className="text-base font-medium">What is one new thing you learned today about AI? *</Label>
        <Textarea
          id="newLearning"
          value={formData.newLearning}
          onChange={(e) => handleInputChange("newLearning", e.target.value)}
          placeholder="Share something new you discovered about AI today..."
          className="mt-2"
          rows={3}
        />
      </div>
      
      <div>
        <Label className="text-base font-medium">How confident are you to start exploring AI tools after this session? *</Label>
        <RadioGroup
          value={formData.confidence}
          onValueChange={(value) => handleInputChange("confidence", value)}
          className="mt-3 space-y-2"
        >
          {["Very Confident", "Confident", "Neutral", "Not Very Confident", "Not at All Confident"].map((level) => (
            <div key={level} className="flex items-center space-x-2">
              <RadioGroupItem value={level} id={`conf-${level}`} />
              <Label htmlFor={`conf-${level}`} className="cursor-pointer">{level}</Label>
            </div>
          ))}
        </RadioGroup>
      </div>
    </div>
  );

  const renderSuggestionsImpact = () => (
    <div className="space-y-8 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-slate-800 text-center mb-6">Suggestions & Impact</h2>
      
      <div>
        <Label htmlFor="improvements" className="text-base font-medium">What could have made this session even better?</Label>
        <Textarea
          id="improvements"
          value={formData.improvements}
          onChange={(e) => handleInputChange("improvements", e.target.value)}
          placeholder="Share your suggestions for improvement..."
          className="mt-2"
          rows={4}
        />
      </div>
      
      <div className="flex items-center justify-between p-4 border rounded-lg">
        <Label htmlFor="more-sessions" className="text-base font-medium">Would you like to attend more sessions on AI?</Label>
        <Switch
          id="more-sessions"
          checked={formData.attendMoreSessions}
          onCheckedChange={(checked) => handleInputChange("attendMoreSessions", checked)}
        />
      </div>
      
      <div>
        <Label className="text-base font-medium">Would you prefer joining a practical workshop?</Label>
        <RadioGroup
          value={formData.workshopPreference}
          onValueChange={(value) => handleInputChange("workshopPreference", value)}
          className="mt-3 space-y-2"
        >
          {["Half-day AI Workshop", "Full-day AI Workshop", "Two-day AI Workshop", "Half-day AI Masterclass", "None"].map((workshop) => (
            <div key={workshop} className="flex items-center space-x-2">
              <RadioGroupItem value={workshop} id={`workshop-${workshop}`} />
              <Label htmlFor={`workshop-${workshop}`} className="cursor-pointer">{workshop}</Label>
            </div>
          ))}
        </RadioGroup>
      </div>
      
      <div>
        <Label className="text-base font-medium">Which topics interest you most for future workshops?</Label>
        <div className="mt-3 space-y-3">
          {["AI Tools for Students", "Career Planning with AI", "AI in Everyday Life", "AI for Image & Video Creation"].map((topic) => (
            <div key={topic} className="flex items-center space-x-2">
              <Checkbox
                id={`topic-${topic}`}
                checked={formData.topicInterests.includes(topic)}
                onCheckedChange={(checked) => handleTopicInterestChange(topic, checked)}
              />
              <Label htmlFor={`topic-${topic}`} className="cursor-pointer">{topic}</Label>
            </div>
          ))}
          <div className="flex items-center space-x-2">
            <Checkbox
              id="topic-other"
              checked={formData.topicInterests.includes("Other")}
              onCheckedChange={(checked) => handleTopicInterestChange("Other", checked)}
            />
            <Label htmlFor="topic-other" className="cursor-pointer">Other:</Label>
            <Input
              value={formData.otherTopic}
              onChange={(e) => handleInputChange("otherTopic", e.target.value)}
              placeholder="Specify other topic"
              className="flex-1"
            />
          </div>
        </div>
      </div>
      
      <div>
        <Label htmlFor="additionalComments" className="text-base font-medium">Any additional comments or feedback?</Label>
        <Textarea
          id="additionalComments"
          value={formData.additionalComments}
          onChange={(e) => handleInputChange("additionalComments", e.target.value)}
          placeholder="Share any other thoughts or feedback..."
          className="mt-2"
          rows={4}
        />
      </div>
      
      <div>
        <Label className="text-base font-medium">Are you interested to join the course? *</Label>
        <RadioGroup
          value={formData.courseInterest}
          onValueChange={(value) => handleInputChange("courseInterest", value)}
          className="flex gap-6 mt-3"
        >
          {["1 month", "4 month", "6 month"].map((duration) => (
            <div key={duration} className="flex items-center space-x-2">
              <RadioGroupItem value={duration} id={`course-${duration}`} />
              <Label htmlFor={`course-${duration}`} className="cursor-pointer">{duration}</Label>
            </div>
          ))}
        </RadioGroup>
      </div>
    </div>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 0: return renderAboutSection();
      case 1: return renderParticipantDetails();
      case 2: return renderSessionExperience();
      case 3: return renderLearningRelevance();
      case 4: return renderSuggestionsImpact();
      default: return renderAboutSection();
    }
  };

  const progressPercentage = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-slate-600">
              Step {currentStep + 1} of {steps.length}
            </span>
            <span className="text-sm font-medium text-slate-600">
              {Math.round(progressPercentage)}% Complete
            </span>
          </div>
          <Progress value={progressPercentage} className="h-2" />
        </div>

        {/* Step Indicators */}
        <div className="flex justify-center mb-8">
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {steps.map((step, index) => (
              <div
                key={step.key}
                className={`flex items-center px-3 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
                  index === currentStep
                    ? "bg-emerald-100 text-emerald-800 border-2 border-emerald-300"
                    : index < currentStep
                    ? "bg-emerald-600 text-white"
                    : "bg-gray-200 text-gray-600"
                }`}
              >
                {step.title}
              </div>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-8">
            {renderCurrentStep()}
          </CardContent>
        </Card>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 0}
            className="flex items-center gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </Button>
          
          {currentStep === steps.length - 1 ? (
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-2 flex items-center gap-2"
            >
              {isSubmitting ? "Submitting..." : "Submit Form"}
            </Button>
          ) : (
            <Button
              onClick={handleNext}
              className="bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-2"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
      
      {/* Success Dialog */}
      <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-emerald-700">
              <Gift className="w-6 h-6" />
              Thank You for Your Feedback!
            </DialogTitle>
            <DialogDescription className="space-y-4 pt-4">
              <p className="text-slate-600">
                Your form has been successfully submitted. As promised, here are your rewards:
              </p>
              
              <div className="bg-emerald-50 p-4 rounded-lg space-y-3">
                <div className="flex items-start gap-2">
                  <span className="bg-emerald-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">1</span>
                  <div>
                    <p className="font-medium text-emerald-800">Access to the Prompting Mastery Kit</p>
                    <a 
                      href="http://prompt-play.aspirasys.in" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-emerald-600 hover:text-emerald-700 underline text-sm inline-flex items-center gap-1"
                    >
                      prompt-play.aspirasys.in <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  <span className="bg-emerald-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">2</span>
                  <div>
                    <p className="font-medium text-emerald-800 flex items-center gap-1">
                      <FileText className="w-4 h-4" />
                      PDF Guide with Recommended AI Tools
                    </p>
                    <p className="text-sm text-emerald-700">Check your email for the download link</p>
                  </div>
                </div>
              </div>
              
              <p className="text-sm text-slate-500 italic">
                Please bookmark these links for future reference!
              </p>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      
      <Toaster />
    </div>
  );
};

export default FeedbackForm;