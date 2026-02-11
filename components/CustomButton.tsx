import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

/**
 * Interface for CustomButton props.
 */
interface CustomButtonProps {
  /** The text to display inside the button */
  title: string;

  onPress: () => void;
}

/**
 * A reusable button component that maintains consistent styling across the app.
 * * @param {CustomButtonProps} props - The component props.
 * @returns {JSX.Element} The rendered button component.
 */
export const CustomButton = ({ title, onPress }: CustomButtonProps) => {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress} activeOpacity={0.8}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#007AFF', // iOS blue style
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 10,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3, // Android shadow
  },
  text: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});