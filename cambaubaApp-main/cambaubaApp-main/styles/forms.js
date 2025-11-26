import { StyleSheet } from 'react-native';

export const forms = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 24,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#d0d0d0',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 12,
    backgroundColor: '#fafafa',
  },
  helper: {
    fontSize: 12,
    color: '#777',
    marginTop: -6,
    marginBottom: 12,
  },
  error: {
    fontSize: 12,
    color: '#b00020',
    marginTop: -6,
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#0e7afe',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonDisabled: {
    backgroundColor: '#9ec7ff',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  previewBox: {
    marginTop: 18,
    padding: 12,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 10,
    backgroundColor: '#fbfbfb',
  },
  previewTitle: {
    fontWeight: '700',
    marginBottom: 6,
  },
});
