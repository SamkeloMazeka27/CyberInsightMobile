import React from 'react';
import {
    View,
    Text,
    StyleSheet,
} from 'react-native';

interface Props {
    domain: string;
    score: number;
    rating: string;
    risk: string;
}

const SummaryCard = ({
    domain,
    score,
    rating,
    risk,
}: Props) => {

    return (

        <View style={styles.card}>

            <Text style={styles.heading}>
                Scan Summary
            </Text>

            <Row
                label="Website"
                value={domain}
            />

            <Row
                label="Score"
                value={`${score}/100`}
            />

            <Row
                label="Rating"
                value={rating}
            />

            <Row
                label="Risk"
                value={risk}
            />

            <Row
                label="Scanned"
                value={new Date().toLocaleString()}
            />

        </View>

    );

};

const Row = ({
    label,
    value,
}: {
    label: string;
    value: string;
}) => (

    <View style={styles.row}>

        <Text style={styles.label}>
            {label}
        </Text>

        <Text style={styles.value}>
            {value}
        </Text>

    </View>

);

const styles = StyleSheet.create({

    card: {

        backgroundColor: "#fff",

        borderRadius: 20,

        padding: 20,

        marginBottom: 20,

        elevation: 2,

    },

    heading: {

        fontSize: 20,

        fontWeight: "700",

        marginBottom: 18,

    },

    row: {

        flexDirection: "row",

        justifyContent: "space-between",

        marginBottom: 12,

    },

    label: {

        color: "#6B7280",

    },

    value: {

        fontWeight: "600",

    },

});

export default SummaryCard;