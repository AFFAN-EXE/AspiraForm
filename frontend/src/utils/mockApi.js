// Mock API for form submission - This will be replaced with actual backend API later
export const submitFeedbackForm = async (formData) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate API call
      console.log("Mock API: Form submission data:", formData);
      
      // Simulate 90% success rate
      if (Math.random() > 0.1) {
        resolve({
          success: true,
          message: "Form submitted successfully!",
          data: {
            submissionId: `ASP_${Date.now()}`,
            timestamp: new Date().toISOString(),
            prompting_kit_access: "http://prompt-play.aspirasys.in",
            pdf_guide_url: "https://example.com/ai-tools-guide.pdf"
          }
        });
      } else {
        reject(new Error("Submission failed. Please try again."));
      }
    }, 2000); // Simulate 2 second delay
  });
};