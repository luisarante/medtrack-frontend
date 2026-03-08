import { View, Text } from 'react-native';

interface WelcomeSectionProps {
  userName: string;
  dateString: string;
}

export function WelcomeSection({ userName, dateString }: WelcomeSectionProps) {
  return (
    <View className="mt-6 mb-4">
      <Text className="text-text-primary text-2xl font-bold">
        Olá, {userName}
      </Text>
      <Text className="text-text-secondary text-sm mt-1">
        {dateString}
      </Text>
    </View>
  );
}