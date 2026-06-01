import React from "react";
import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    StatusBar,
    Image,
    Dimensions
} from "react-native";

const { width } = Dimensions.get("window");

const FirstScreen = ({ navigation }: any) => {
    const tonavigation = () => {
        navigation.navigate("Main");
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#0B1220" />

            <View style={styles.mainContent}>
                <View style={{ width: width * 0.8, height: width * 0.8, marginBottom: 30, justifyContent: "center", alignItems: "center" }}>
                    <Image
                        source={require("../assets/taqsna.png")}
                        style={styles.heroImage}
                        resizeMode="contain"
                    />
                </View>

                <View style={styles.textContent}>
                    <Text style={styles.title}>Taqsna</Text>
                    <Text style={styles.subtitle}>
                        Get accurate weather forecasts and 7-day predictions wherever you are.
                    </Text>
                </View>
            </View>

            <View style={styles.actionGroup}>
                <TouchableOpacity
                    style={styles.button}
                    activeOpacity={0.9}
                    onPress={tonavigation}
                >
                    <Text style={styles.buttonText}>Get Started</Text>
                </TouchableOpacity>

                <Text style={styles.footer}>
                    Developed by Amine Lebrini
                </Text>
            </View>
        </View>
    );
};

export default FirstScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0B1220",
        paddingHorizontal: 28,
        paddingTop: 70,
        paddingBottom: 30,
    },
    mainContent: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    heroImage: {
        width: "65%",
        height: "65%",
        borderRadius: 20,
    },
    textContent: {
        alignItems: "center",
        paddingHorizontal: 16,
    },
    title: {
        color: "#FFFFFF",
        fontSize: 38,
        fontWeight: "900",
        letterSpacing: -1.2,
        marginBottom: 14,
    },
    subtitle: {
        color: "#94A3B8",
        fontSize: 15,
        textAlign: "center",
        lineHeight: 24,
        fontWeight: "400",
        opacity: 0.9,
    },
    actionGroup: {
        width: "100%",
        marginTop: "auto",
    },
    button: {
        backgroundColor: "#FFFFFF",
        height: 56,
        borderRadius: 28,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 24,
        shadowColor: "#FFFFFF",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 2,
    },
    buttonText: {
        color: "#0B1220",
        fontSize: 16,
        fontWeight: "700",
        letterSpacing: -0.2,
    },
    footer: {
        textAlign: "center",
        color: "#334155",
        fontSize: 11,
        fontWeight: "600",
        letterSpacing: 0.5,
        textTransform: "uppercase",
    },
});