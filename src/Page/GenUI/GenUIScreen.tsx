import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    ActivityIndicator,
    StyleSheet,
    SafeAreaView,
    Alert,
    Platform,
} from 'react-native';

import { UIRenderer } from '../../MasterConfig/UIRenderer';

// ScreenRenderer acts as a wrapper for the existing UIRenderer
const ScreenRenderer = ({ ui }: any) => {
    if (!ui || Object.keys(ui).length === 0) return null;
    return <UIRenderer config={ui} />;
};

const GenUIScreen = () => {
    const [prompt, setPrompt] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    const [uiJson, setUiJson] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);

    const callAntigravityAPI = async (mode: 'generate' | 'modify') => {
        if (!prompt.trim()) {
            Alert.alert('Error', 'Please enter a prompt');
            return;
        }

        setLoading(true);
        setError(null);

        const BASE_URL = Platform.select({
            ios: 'http://localhost:3000',
            android: 'http://10.0.2.2:3000',
            default: 'http://localhost:3000',
        });


        try {
            const body: any = {
                prompt,
                mode,
            };

            if (mode === 'modify' && uiJson) {
                body.existingJson = uiJson;
            }

            const response = await fetch(`${BASE_URL}/api/antigravity`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(body),
            });

            if (!response.ok) {
                throw new Error(`API failed with status ${response.status}`);
            }

            const result = await response.json();
            setUiJson(result);
        } catch (err: any) {
            console.error('API Error:', err);
            
            // Fallback mock logic if server is unreachable
            if (err.message.includes('Network request failed') || err.message.includes('failed to fetch')) {
                 setError('Network error: Could not connect to dev server at ' + BASE_URL + '. Using mock response.');
                 // Sample mock response for demonstration
                 const mockUi = {
                     layout: { type: "column", padding: 20, bgColor: "white", gap: 16 },
                     sections: {
                         top: [
                             { type: "Label", props: { text: "AI Generated Preview (Mock)", textStyle: "H1" } },
                             { type: "Label", props: { text: "The real API at " + BASE_URL + " was unreachable, so here is a sample based on your prompt: " + prompt, textStyle: "BodyRegular" } }
                         ],
                         bottom: [
                             { type: "Button", props: { title: "Got it!", type: "Primary" } }
                         ]
                     }
                 };
                 setUiJson(mockUi);
            } else {
                setError(err.message || 'Something went wrong');
            }
        } finally {
            setLoading(true); // Keep loading state a bit longer for effect? No, set to false.
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.inputContainer}>
                    <Text style={styles.label}>AI Prompt</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Describe the UI you want to create..."
                        placeholderTextColor="#999"
                        multiline
                        numberOfLines={4}
                        value={prompt}
                        onChangeText={setPrompt}
                    />
                </View>

                <View style={styles.buttonRow}>
                    <TouchableOpacity
                        style={[styles.button, styles.generateButton, loading && styles.disabledButton]}
                        onPress={() => callAntigravityAPI('generate')}
                        disabled={loading}
                    >
                        <Text style={styles.buttonText}>Generate UI</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.button, styles.modifyButton, loading && styles.disabledButton]}
                        onPress={() => callAntigravityAPI('modify')}
                        disabled={loading || !uiJson}
                    >
                        <Text style={styles.buttonText}>Modify UI</Text>
                    </TouchableOpacity>
                </View>

                {loading && (
                    <View style={styles.loaderContainer}>
                        <ActivityIndicator size="large" color="#007AFF" />
                        <Text style={styles.loadingText}>AI is thinking...</Text>
                    </View>
                )}

                {error && (
                    <View style={styles.errorContainer}>
                        <Text style={styles.errorText}>{error}</Text>
                    </View>
                )}

                {uiJson && (
                    <View style={styles.outputContainer}>
                        <Text style={styles.sectionTitle}>Generated JSON</Text>
                        <View style={styles.jsonBox}>
                            <ScrollView nestedScrollEnabled={true} style={styles.jsonScroll}>
                                <Text style={styles.jsonText}>{JSON.stringify(uiJson, null, 2)}</Text>
                            </ScrollView>
                        </View>

                        <Text style={styles.sectionTitle}>UI Preview</Text>
                        <View style={styles.previewBox}>
                            <ScreenRenderer ui={uiJson} />
                        </View>
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA',
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 40,
    },
    inputContainer: {
        marginBottom: 20,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 8,
        color: '#333',
    },
    input: {
        backgroundColor: '#FFF',
        borderWidth: 1,
        borderColor: '#DDD',
        borderRadius: 12,
        padding: 15,
        minHeight: 120,
        textAlignVertical: 'top',
        fontSize: 16,
        color: '#333',
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 12,
        marginBottom: 20,
    },
    button: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    generateButton: {
        backgroundColor: '#007AFF',
    },
    modifyButton: {
        backgroundColor: '#34C759',
    },
    disabledButton: {
        backgroundColor: '#CCC',
        elevation: 0,
        shadowOpacity: 0,
    },
    buttonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    loaderContainer: {
        padding: 20,
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 10,
        color: '#666',
        fontSize: 14,
    },
    errorContainer: {
        padding: 15,
        backgroundColor: '#FFEBEE',
        borderRadius: 8,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#FFCDD2',
    },
    errorText: {
        color: '#D32F2F',
        fontSize: 14,
        textAlign: 'center',
    },
    outputContainer: {
        marginTop: 10,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 12,
        marginTop: 10,
        color: '#222',
    },
    jsonBox: {
        backgroundColor: '#1E1E1E',
        borderRadius: 12,
        padding: 12,
        height: 250,
        marginBottom: 20,
    },
    jsonScroll: {
        flex: 1,
    },
    jsonText: {
        color: '#00FF41',
        fontFamily: 'Courier',
        fontSize: 12,
    },
    previewBox: {
        backgroundColor: '#FFF',
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: '#EEE',
        minHeight: 300,
        elevation: 1,
    },
});

export default GenUIScreen;
