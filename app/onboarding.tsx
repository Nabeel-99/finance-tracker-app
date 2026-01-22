import OnboardingSwiper from "@/components/onboarding-swiper";
import React from "react";

const Onboarding = () => {
  const slides = [
    {
      icon: "📊",
      title: "Track your finances",
      description:
        "Log every purchase and see exactly where your money goes each month",
    },
    {
      icon: "🎯",
      title: "Set Budgets",
      description:
        "Create monthly budgets for each category and get alerts when you're close to your limit",
    },
    {
      icon: "📈",
      title: "Analyze & Save",
      description:
        "Get insights into your spending habits and discover ways to save more money",
    },
  ];
  return <OnboardingSwiper slides={slides} />;
};

export default Onboarding;
