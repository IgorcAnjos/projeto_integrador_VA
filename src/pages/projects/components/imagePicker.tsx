import React, {useState} from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import * as ImagePicker from 'expo-image-picker';

interface imagePickerProps {
    handlePickImage: (image: string) => void;
}

const ImagePickerComponent = ({handlePickImage}: imagePickerProps) => {
    const [imageBase64, setImageBase64] = useState("");

    const pickImage = async () => {
        // Solicita permissão
        const {status} = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (status !== 'granted') {
            alert('Desculpe, precisamos de permissão para acessar suas fotos!');
            return;
        }

        // Abre o seletor de imagens
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1,
            base64: true
        });

        if (!result.canceled) {
            setImageBase64(result.assets[0].base64!);
            handlePickImage(result.assets[0].base64!);
        }
    };

    return (
        <View style={styles.container}>
            {!imageBase64 ? (
                <Pressable style={styles.uploadArea} onPress={pickImage}>
                    <View style={styles.uploadIcon}>
                        <Text style={styles.uploadIconText}>📷</Text>
                    </View>
                    <Text style={styles.uploadText}>Selecionar Imagem</Text>
                    <Text style={styles.uploadSubtext}>Toque para escolher da galeria</Text>
                </Pressable>
            ) : (
                <View style={styles.imagePreviewContainer}>
                    <Image
                        source={{uri: `data:image/jpeg;base64,${imageBase64}`}}
                        style={styles.imagePreview}
                    />
                    <Pressable
                        style={styles.removeButton}
                        onPress={() => {
                            setImageBase64("")
                            handlePickImage("")
                        }}
                    >
                        <Text style={styles.removeButtonText}>✕</Text>
                    </Pressable>
                    <Pressable
                        style={styles.changeButton}
                        onPress={pickImage}
                    >
                        <Text style={styles.changeButtonText}>Alterar</Text>
                    </Pressable>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    uploadArea: {
        backgroundColor: '#FAFAFA',
        borderWidth: 2,
        borderColor: '#E0E0E0',
        borderStyle: 'dashed',
        borderRadius: 12,
        paddingVertical: 32,
        paddingHorizontal: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    uploadIcon: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#F5F5F5',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },
    uploadIconText: {
        fontSize: 32,
    },
    uploadText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 4,
    },
    uploadSubtext: {
        fontSize: 13,
        color: '#666',
    },
    imagePreviewContainer: {
        position: 'relative',
        borderRadius: 12,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#E0E0E0',
        backgroundColor: '#FAFAFA',
    },
    imagePreview: {
        width: '100%',
        height: 200,
        objectFit: 'cover',
        resizeMode: 'cover',
    },
    removeButton: {
        position: 'absolute',
        top: 8,
        right: 8,
        backgroundColor: '#E53935',
        borderRadius: 20,
        width: 32,
        height: 32,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 4,
    },
    removeButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
        lineHeight: 18,
    },
    changeButton: {
        position: 'absolute',
        bottom: 12,
        right: 12,
        backgroundColor: 'rgba(102, 102, 102, 0.9)',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 3,
    },
    changeButtonText: {
        color: 'white',
        fontSize: 13,
        fontWeight: '600',
    },
});

export default ImagePickerComponent;