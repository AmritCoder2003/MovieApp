import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';

export default function Profile() {
  return (
    <ScrollView className="flex-1 bg-black">
      <View className="items-center mt-10 px-4">
        {/* Avatar */}
        <Image
          source={{ uri: 'https://i.pravatar.cc/150?img=12' }}
          className="w-32 h-32 rounded-full border-4 border-indigo-500 mb-4"
        />

        {/* Name & Bio */}
        <Text className="text-2xl font-bold text-blue-100">Amrit Chattopadhyay</Text>
        <Text className="text-sm text-blue-100 mt-1">
          Mobile Developer • Tech Enthusiast 🚀
        </Text>

        {/* Stats */}
        <View className="flex-row mt-6">
          <View className="items-center mx-5">
            <Text className="text-lg font-semibold text-blue-100">120</Text>
            <Text className="text-xs text-blue-100">Posts</Text>
          </View>
          <View className="items-center mx-5">
            <Text className="text-lg font-semibold text-blue-100">4.2K</Text>
            <Text className="text-xs text-blue-100">Followers</Text>
          </View>
          <View className="items-center mx-5">
            <Text className="text-lg font-semibold text-blue-100">350</Text>
            <Text className="text-xs text-blue-100">Following</Text>
          </View>
        </View>

        {/* Edit Button */}
        <TouchableOpacity className="bg-indigo-600 px-6 py-2 rounded-full mt-5">
          <Text className="text-white font-semibold text-sm">Edit Profile</Text>
        </TouchableOpacity>

        {/* About Section */}
        <View className="mt-10 w-full">
          <Text className="text-lg font-semibold text-blue-100 mb-2">
            About Me
          </Text>
          <Text className="text-sm text-blue-100 leading-5">
            Passionate about creating mobile experiences. Always learning and
            exploring new technologies. Love to travel 🌍 and code 💻.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
