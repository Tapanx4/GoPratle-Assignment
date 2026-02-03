export interface FormData {
  // Step 1: Basics
  eventName: string;
  eventType: string;
  eventDate: string;
  location: string;
  hiringCategory: 'planner' | 'performer' | 'crew' | '';
  
  // Step 2: Specifics
  // Planner
  budget: string;
  guestCount: string;
  // Performer
  genre: string;
  duration: string;
  // Crew
  crewRole: string;
  shiftHours: string;
}

export interface StepProps {
  formData: FormData;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}

export interface Step1Props extends StepProps {
  handleCategorySelect: (category: string) => void;
}