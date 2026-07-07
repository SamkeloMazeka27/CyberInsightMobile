import React from "react";
import {
    ScrollView,
    View,
    Text,
    TouchableOpacity,
} from "react-native";

import { useNavigation, useRoute } from "@react-navigation/native";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";

import styles from "./SecurityInfoScreen.styles";

import { securityModules } from "../../../data/securityModules";

const SecurityInfoScreen = () => {

    const navigation = useNavigation<any>();

    const route = useRoute<any>();

    const { title } = route.params;

    console.log("TITLE:", title);

    const module =
        securityModules[title as keyof typeof securityModules];

    console.log("MODULE:", module);

    return (

        <ScrollView style={styles.container}>

            <View style={styles.header}>

                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                >

                    <MaterialIcons
                        name="arrow-back"
                        size={28}
                        color="#111827"
                    />

                </TouchableOpacity>

                <Text style={styles.headerTitle}>
                    {title}
                </Text>

            </View>

            <View style={styles.card}>

                <Text style={styles.title}>
                    What is {title}?
                </Text>

                <Text style={styles.description}>
                    {module.description}
                </Text>

            </View>

            <View style={styles.card}>

                <Text style={styles.title}>
                    Why is it important?
                </Text>

                {module.importance.map((item: string, index: number) => (

                    <Text
                        key={index}
                        style={styles.listItem}
                    >
                        • {item}
                    </Text>

                ))}

            </View>

            <View style={styles.card}>

                <Text style={styles.title}>
                    CyberInsight Recommendation
                </Text>

                <Text style={styles.description}>
                    {module.recommendation}
                </Text>

            </View>

        </ScrollView>

    );

};

export default SecurityInfoScreen;