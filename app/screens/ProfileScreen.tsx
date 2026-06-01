import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';

const ProfileScreen = () => {
    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <View style={styles.headerCard}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>AL</Text>
                </View>
                <View style={styles.headerInfo}>
                    <Text style={styles.name}>Amine Lebrini</Text>
                    <Text style={styles.city}>📍 Khouribga, Morocco</Text>
                </View>
            </View>

            <Text style={styles.sectionTitle}>Preferences</Text>
            <View style={styles.groupCard}>
                <View style={styles.row}>
                    <Text style={styles.rowLabel}>Favorite City</Text>
                    <Text style={styles.rowValue}>Casablanca</Text>
                </View>
                <View style={styles.separator} />
                <View style={styles.row}>
                    <Text style={styles.rowLabel}>Temperature Unit</Text>
                    <Text style={styles.rowValue}>Celsius</Text>
                </View>
            </View>

            <Text style={styles.sectionTitle}>Application</Text>
            <View style={styles.groupCard}>
                <View style={styles.row}>
                    <Text style={styles.rowLabel}>App Version</Text>
                    <Text style={styles.rowValue}>Taqsna v1.0</Text>
                </View>
                <View style={styles.separator} />
                <View style={styles.row}>
                    <Text style={styles.rowLabel}>Role</Text>
                    <Text style={styles.rowValue}>Full-Stack Web & Mobile App Developer</Text>
                </View>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0B1220",
    },
    contentContainer: {
        paddingHorizontal: 18,
        paddingTop: 55,
        paddingBottom: 40,
    },
    headerCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#172033",
        padding: 16,
        borderRadius: 14,
        marginBottom: 30,
    },
    avatar: {
        width: 62,
        height: 62,
        borderRadius: 31,
        backgroundColor: "#2563EB",
        justifyContent: "center",
        alignItems: "center",
    },
    avatarText: {
        color: "#FFF",
        fontSize: 21,
        fontWeight: "700",
    },
    headerInfo: {
        marginLeft: 15,
        flex: 1,
    },
    name: {
        fontSize: 20,
        fontWeight: "700",
        color: "#F8FAFC",
        marginBottom: 4,
    },
    city: {
        fontSize: 13,
        color: "#94A3B8",
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: "700",
        color: "#64748B",
        textTransform: "uppercase",
        letterSpacing: 0.6,
        marginLeft: 4,
        marginBottom: 10,
    },
    groupCard: {
        backgroundColor: "#172033",
        borderRadius: 14,
        paddingHorizontal: 15,
        marginBottom: 24,
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 16,
    },
    rowLabel: {
        fontSize: 15,
        color: "#CBD5E1",
        fontWeight: "500",
    },
    rowValue: {
        fontSize: 14,
        color: "#38BDF8",
        fontWeight: "600",
    },
    separator: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: "#263449",
    },
});

export default ProfileScreen;