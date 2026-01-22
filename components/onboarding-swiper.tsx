import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface OnboardingSwiperProps {
  slides: {
    icon: string;
    title: string;
    description: string;
  }[];
}

const { width } = Dimensions.get("window");

const OnboardingSwiper = ({ slides }: OnboardingSwiperProps) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollX = useRef(new Animated.Value(0)).current;
  const isLastSlide = activeSlide === slides.length - 1;

  const handleSkip = () => {
    router.replace("/get-started");
  };

  const nextSlide = () => {
    if (isLastSlide) {
      router.replace("/get-started");
      return;
    }

    const nextIndex = activeSlide + 1;

    Animated.timing(scrollX, {
      toValue: -nextIndex * width,
      duration: 400,
      useNativeDriver: true,
    }).start();

    setActiveSlide(nextIndex);
  };

  const goToSlide = (index: number) => {
    if (index === activeSlide) return;

    Animated.timing(scrollX, {
      toValue: -index * width,
      duration: 400,
      useNativeDriver: true,
    }).start();

    setActiveSlide(index);
  };

  return (
    <View className="flex-1 bg-black">
      {/* Skip Button */}
      <View className="py-8 px-6 items-end z-10">
        <TouchableOpacity onPress={handleSkip} activeOpacity={0.7}>
          <Text className="text-white text-base">Skip</Text>
        </TouchableOpacity>
      </View>

      {/* Slides Container */}
      <View className="flex-1 justify-center">
        <Animated.View
          style={{
            flexDirection: "row",
            width: width * slides.length,
            transform: [{ translateX: scrollX }],
          }}
        >
          {slides.map((slide, index) => (
            <View
              key={index}
              style={{ width }}
              className="flex-1 justify-center items-center px-6"
            >
              <View className="items-center gap-4">
                <View
                  style={{
                    shadowColor: "#667eea",
                    shadowOffset: { width: 0, height: 10 },
                    shadowOpacity: 0.5,
                    shadowRadius: 20,
                    elevation: 10,
                  }}
                >
                  <LinearGradient
                    colors={["#667eea", "#764ba2"]}
                    style={{
                      padding: 25,
                      borderRadius: 20,
                    }}
                  >
                    <Text className="text-5xl">{slide.icon}</Text>
                  </LinearGradient>
                </View>

                <Text className="text-white font-bold text-4xl text-center mt-4">
                  {slide.title}
                </Text>

                <Text className="text-white/80 text-center text-lg max-w-[280px]">
                  {slide.description}
                </Text>
              </View>
            </View>
          ))}
        </Animated.View>
      </View>

      <View className="gap-6 items-center pb-8 px-6">
        <View className="flex-row gap-2 justify-center items-center">
          {slides.map((_, index) => (
            <TouchableOpacity
              key={index}
              className={`h-2 rounded-full ${
                index === activeSlide
                  ? "bg-[#8398f5] border border-[#667eea] w-8"
                  : "bg-white/50 w-2"
              }`}
              onPress={() => goToSlide(index)}
              activeOpacity={0.7}
            />
          ))}
        </View>

        <TouchableOpacity activeOpacity={0.7} onPress={nextSlide}>
          <View
            style={{
              shadowColor: "#667eea",
              shadowOffset: { width: 0, height: 10 },
              shadowOpacity: 0.5,
              shadowRadius: 20,
              elevation: 10,
            }}
          >
            <LinearGradient
              colors={["#667eea", "#764ba2"]}
              style={{
                borderRadius: 100,
                minWidth: 250,
              }}
            >
              <Text className="text-white text-xl text-center font-bold py-5 px-8">
                {isLastSlide ? "Get Started" : "Next"}
              </Text>
            </LinearGradient>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default OnboardingSwiper;
