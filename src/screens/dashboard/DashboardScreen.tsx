import React from 'react';
import { ScrollView } from 'react-native';

import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';

import { MainTabParamList } from '../../types/navigation';

import WelcomeCard from './components/WelcomeCard';
import OverallScoreCard from './components/OverallScoreCard';
import QuickActions from './components/QuickActions';
import RecentScanCard from './components/RecentScanCard';

import styles from './DashboardScreen.styles';

type DashboardNavigationProp =
    BottomTabNavigationProp<MainTabParamList, 'Dashboard'>;

interface Props {
    navigation: DashboardNavigationProp;
}

const DashboardScreen = ({ navigation }: Props) => {

    return (

        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >

            <WelcomeCard />

            <OverallScoreCard />

            <QuickActions
                navigation={navigation}
            />

            <RecentScanCard
                navigation={navigation}
            />

        </ScrollView>

    );

};

export default DashboardScreen;