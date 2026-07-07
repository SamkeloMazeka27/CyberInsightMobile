import React from 'react';
import {
    View,
    Text,
    ScrollView,
} from 'react-native';

import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

import ScoreCard from './components/ScoreCard';
import SummaryCard from './components/SummaryCard';
import ModuleCard from './components/ModuleCard';

import AppHeader from '../../components/AppHeader/AppHeader';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import InfoCard from '../../components/InfoCard/InfoCard';
import styles from './ResultsScreen.styles';
import { ScanReport } from '../../models/ScanReport';

type RouteParams = {
    Results: {
        report: ScanReport;
    };
};

const ResultsScreen = () => {

    const navigation = useNavigation<any>();

    const route = useRoute<RouteProp<RouteParams, 'Results'>>();

    const { report } = route.params;

    const modules = [

        {
            title: 'SSL / TLS',
            subtitle: report.ssl?.success ? 'Healthy' : 'Needs Attention',
            icon: 'lock',
            color: '#16A34A',
            data: report.tls_intelligence,
        },

        {
            title: 'DNS Intelligence',
            subtitle: report.dns?.success ? 'Healthy' : 'Needs Attention',
            icon: 'dns',
            color: '#2563EB',
            data: report.dns_intelligence,
        },

        {
            title: 'Security Headers',
            subtitle: report.headers?.success ? 'Healthy' : 'Needs Attention',
            icon: 'security',
            color: '#F59E0B',
            data: report.headers,
        },

        {
            title: 'HTTP Intelligence',
            subtitle: report.http_intelligence?.success
                ? 'Healthy'
                : 'Needs Attention',
            icon: 'language',
            color: '#06B6D4',
            data: report.http_intelligence,
        },

        {
            title: 'Domain (WHOIS)',
            subtitle: report.domain?.success ? 'Healthy' : 'Needs Attention',
            icon: 'public',
            color: '#9333EA',
            data: report.domain,
        },

        {
            title: 'Network Ports',
            subtitle: report.port_intelligence?.success
                ? 'Healthy'
                : 'Needs Attention',
            icon: 'router',
            color: '#EA580C',
            data: report.port_intelligence,
        },

        {
            title: 'Technologies',
            subtitle: report.technology?.success
                ? 'Detected'
                : 'Not Detected',
            icon: 'memory',
            color: '#0EA5E9',
            data: report.technology,
        },

    ];

    return (

        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
        >

            <AppHeader
                title="Scan Results"
                onBack={() => navigation.goBack()}
            />

            <Text style={styles.domain}>
                {report.url.domain}
            </Text>

            <ScoreCard
                score={report.security.score}
                grade={report.security.grade}
                risk={report.security.risk}
            />

            <SummaryCard
                domain={report.url.domain}
                score={report.security.score}
                grade={report.security.grade}
                risk={report.security.risk}
            />

            <SectionTitle
                title="Security Modules"
            />

            {modules.map(module => (

                <ModuleCard
                    key={module.title}
                    title={module.title}
                    subtitle={module.subtitle}
                    icon={module.icon}
                    color={module.color}
                    onPress={() =>
                        navigation.navigate("Details", {
                            title: module.title,
                            data: module.data,
                        })
                    }
                />

            ))}

            <SectionTitle
                title="Security Breakdown"
            />

            <InfoCard>

                {report.security.breakdown.map((item: string, index: number) => (

                    <Text
                        key={index}
                        style={styles.breakdownItem}
                    >
                        • {item}
                    </Text>

                ))}

            </InfoCard>

            <SectionTitle
                title="Recommendations"
            />

            <InfoCard>

                {report.security.breakdown.length === 0 ? (

                    <Text>No recommendations available.</Text>

                ) : (

                    report.security.breakdown.map((item: string, index: number) => (

                        <Text
                            key={index}
                            style={styles.breakdownItem}
                        >
                            ✓ {item}
                        </Text>

                    ))

                )}

            </InfoCard>

            <View style={styles.spacer} />

        </ScrollView>

    );

};



export default ResultsScreen;