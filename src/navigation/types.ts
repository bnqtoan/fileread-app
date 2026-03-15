import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Home: undefined;
  Viewer: {
    uri: string;
    name: string;
  };
  Settings: undefined;
};

export type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;
export type ViewerScreenProps = NativeStackScreenProps<RootStackParamList, 'Viewer'>;
export type SettingsScreenProps = NativeStackScreenProps<RootStackParamList, 'Settings'>;
