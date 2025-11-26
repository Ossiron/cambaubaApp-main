import React, { useMemo, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, View, Button } from 'react-native';
import { forms } from '../styles/forms';
import {styles} from '../styles/styles';
import { registerProduct } from '../database/operacoes';
// Opcional: salve localmente se quiser histórico simples

const alert = (Platform.OS === 'web') && ((t,d) => {window.alert([t,d].filter(Boolean).join('\n'))}) || Alert.alert;


export default function ProductRegisterScreen({mudarTela, usuarioId}) {
  const [productName, setProductName] = useState('');
  const [quantity, setQuantity] = useState('');

  // Validações simples
  const quantityNumber = useMemo(() => {
    const onlyDigits = quantity.replace(/[^\d]/g, '');
    return onlyDigits.length ? parseInt(onlyDigits, 10) : 0;
  }, [quantity]);

  const errors = useMemo(() => {
    const e = {};
    if (!productName.trim()) e.productName = 'Informe o nome do produto.';
    if (!quantity.trim()) e.quantity = 'Informe a quantidade.';
    else if (Number.isNaN(quantityNumber) || quantityNumber < 1) e.quantity = 'Quantidade deve ser um inteiro ≥ 1.';
    return e;
  }, [ productName, quantity, quantityNumber]);

  const isValid = Object.keys(errors).length === 0;

  const handleSubmit = () => {
  if (!isValid) {
    alert('Corrija os campos', 'Verifique os erros antes de enviar.');
    return;
  }

  const payload = {
    productName: productName.trim(),
    quantity: quantityNumber,
    createdAt: new Date().toISOString(),
  };

  // Aqui futuramente entrará o código para enviar ao backend
  console.log('Registro enviado:', payload);

  registerProduct(productName, quantity, mudarTela);

  // Limpa o formulário
  setProductName('');
  setQuantity('');
};


const voltar = () => {
    mudarTela("homeAdmin");
    }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={forms.container} keyboardShouldPersistTaps="handled">
        <Text style={forms.title}>Registrar Produto</Text>

        <Text style={forms.label}>Produto</Text>
        <TextInput
          style={forms.input}
          value={productName}
          onChangeText={setProductName}
          autoCapitalize="sentences"
          returnKeyType="next"
        />
        {errors.productName ? <Text style={forms.error}>{errors.productName}</Text> : <Text style={forms.helper}>Nome do produto a registrar.</Text>}

        <Text style={forms.label}>Quantidade</Text>
        <TextInput
          style={forms.input}
          value={quantity}
          onChangeText={setQuantity}
          keyboardType="numeric"
          returnKeyType="done"
        />
        {errors.quantity ? <Text style={forms.error}>{errors.quantity}</Text> : <Text style={forms.helper}>Número inteiro ≥ 1.</Text>}

        <TouchableOpacity
          onPress={handleSubmit}
          disabled={!isValid}
          style={[forms.button, !isValid && forms.buttonDisabled]}
          activeOpacity={0.9}
        >
          <Text style={forms.buttonText}>Registrar</Text>
        </TouchableOpacity>

        {/* Pré-visualização do que será enviado (ajuda nos testes) */}
        <View style={forms.previewBox}>
          <Text style={forms.previewTitle}>Pré-visualização</Text>
          <Text>Produto: {productName || '—'}</Text>
          <Text>Quantidade: {quantityNumber || '—'}</Text>
        </View>

        <View style={styles.actBtn}>
                                    <Button title="Voltar para o Painel Administrador" onPress={voltar}/>
                            </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
