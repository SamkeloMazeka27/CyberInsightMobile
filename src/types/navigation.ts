export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  Register: undefined;
  Dashboard: undefined;
  Scan: undefined;
  History: undefined;
  Profile: undefined;
  Results: { scanId?: string };
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type MainTabParamList = {
  Dashboard: undefined;
  Scan: undefined;
  History: undefined;
  Profile: undefined;
};