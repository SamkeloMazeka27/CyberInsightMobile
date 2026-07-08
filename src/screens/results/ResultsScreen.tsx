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

console.log("Recommendations:", report.security.recommendations);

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
                rating={report.security.rating}
                risk={report.security.risk}
            />

            <SummaryCard
                domain={report.url.domain}
                score={report.security.score}
                rating={report.security.rating}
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
                title="Security Findings"
            />

            <InfoCard>

                {report.security.findings.length === 0 ? (

                    <Text>No findings available.</Text>

                ) : (

                    report.security.findings.map((item: any, index: number) => (

                        <View
                            key={index}
                            style={{
                                flexDirection: 'row',
                                alignItems: 'flex-start',
                                marginBottom: 12,
                            }}
                        >
                            <MaterialIcons
                                name="info"
                                size={20}
                                color="#2563EB"
                            />

                            <View
                                style={{
                                    marginLeft: 10,
                                    flex: 1,
                                }}
                            >

                                <Text
                                    style={{
                                        fontWeight: "700",
                                        color: "#111827",
                                    }}
                                >
                                    {item.module}
                                </Text>

                                <Text
                                    style={styles.breakdownItem}
                                >
                                    {item.message}
                                </Text>

                            </View>

                        </View>

                    ))

                )}

            </InfoCard>

            <SectionTitle
                title="Recommendations"
            />

            <InfoCard>

                {report.security.recommendations.length === 0 ? (

                    <Text>No recommendations available.</Text>

                ) : (

                    report.security.recommendations.map((item: any, index: number) => (

                        <View
                            key={index}
                            style={{
                                flexDirection: 'row',
                                alignItems: 'flex-start',
                                marginBottom: 12,
                            }}
                        >
                            <MaterialIcons
                                name="check-circle"
                                size={20}
                                color="#16A34A"
                            />

                            <View
                                style={{
                                    marginLeft: 10,
                                    flex: 1,
                                }}
                            >

                                <Text
                                    style={{
                                        fontWeight: "700",
                                        color: "#111827",
                                    }}
                                >
                                    {item.module}
                                </Text>

                                <Text
                                    style={styles.breakdownItem}
                                >
                                    {item.message}
                                </Text>

                            </View>

                        </View>

                    ))

                )}

            </InfoCard>

            <View style={styles.spacer} />

        </ScrollView>

    );

};



export default ResultsScreen;