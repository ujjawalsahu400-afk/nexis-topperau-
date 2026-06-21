import React from "react";
import { View, Text, SafeAreaView, ScrollView } from "react-native";
import { Button } from "@/components/ui/Button";
import { COLORS } from "@/constants/theme";
import { GraduationCap, Zap, Trophy, Users } from "lucide-react-native";

export default function Home() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView contentContainerClassName="p-6">
        <View className="items-center mb-8">
          <View className="bg-primary-light p-4 rounded-full mb-4">
            <GraduationCap size={40} color={COLORS.primary.DEFAULT} />
          </View>
          <Text className="text-3xl font-bold text-gray-900 text-center">
            Welcome to TopperAI
          </Text>
          <Text className="text-gray-500 text-center mt-2 text-lg">
            Your personalized AI study companion
          </Text>
        </View>

        <View className="flex-row flex-wrap justify-between gap-y-4 mb-8">
          <FeatureCard
            icon={<Zap size={24} color={COLORS.primary.DEFAULT} />}
            title="AI Notes"
            description="Generate instant summaries from any topic."
          />
          <FeatureCard
            icon={<Trophy size={24} color={COLORS.primary.DEFAULT} />}
            title="AI Quizzes"
            description="Test your knowledge with custom quizzes."
          />
          <FeatureCard
            icon={<Users size={24} color={COLORS.primary.DEFAULT} />}
            title="Battles"
            description="Challenge your friends in real-time."
          />
        </View>

        <View className="gap-y-4">
          <Button
            label="Get Started"
            onPress={() => console.log("Get Started pressed")}
            size="lg"
          />
          <Button
            label="Explore Features"
            onPress={() => console.log("Explore Features pressed")}
            variant="outline"
            size="lg"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <View className="w-[48%] bg-gray-50 p-4 rounded-2xl border border-gray-100">
      <View className="mb-2">{icon}</View>
      <Text className="font-bold text-gray-900 mb-1">{title}</Text>
      <Text className="text-gray-500 text-xs leading-4">{description}</Text>
    </View>
  );
}
