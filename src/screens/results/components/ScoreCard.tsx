import React from 'react';
import {
    View,
    Text,
    StyleSheet,
} from 'react-native';

interface Props {
    score: number;
    grade: string;
    risk: string;
}

const ScoreCard = ({
    score,
    grade,
    risk,
}: Props) => {

    const getColor = () => {

        if (score >= 90) return "#16A34A";

        if (score >= 75) return "#2563EB";

        if (score >= 60) return "#F59E0B";

        return "#DC2626";

    };

    return (

        <View style={styles.card}>

            <View
                style={[
                    styles.circle,
                    {
                        borderColor: getColor(),
                    },
                ]}
            >
                <Text
                    style={[
                        styles.score,
                        {
                            color: getColor(),
                        },
                    ]}
                >
                    {score}
                </Text>

                <Text style={styles.outOf}>
                    /100
                </Text>

            </View>

            <View style={styles.info}>

                <Text style={styles.grade}>
                    Grade {grade}
                </Text>
                <Text
                    style={{
                        color: '#6B7280',
                        marginTop: 8,
                    }}
                >

                    CyberInsight Security Score

                </Text>
                <Text style={styles.risk}>
                    {risk} Risk
                </Text>

            </View>

        </View>

    );

};

const styles = StyleSheet.create({

    card: {

        backgroundColor: "#fff",

        borderRadius: 20,

        padding: 22,

        flexDirection: "row",

        alignItems: "center",

        marginBottom: 20,

        elevation: 3,

    },

    circle: {

        width: 100,

        height: 100,

        borderRadius: 50,

        borderWidth: 5,

        justifyContent: "center",

        alignItems: "center",

    },

    score: {

        fontSize: 34,

        fontWeight: "bold",

    },

    outOf: {

        color: "#666",

    },

    info: {

        marginLeft: 25,

    },

    grade: {

        fontSize: 26,

        fontWeight: "700",

    },

    risk: {

        fontSize: 18,

        color: "#666",

        marginTop: 6,

    },

});

export default ScoreCard;