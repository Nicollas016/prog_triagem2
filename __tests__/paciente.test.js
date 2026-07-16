const Paciente = require('../models/Paciente')

describe('teste unitário do sistema de triagem de pacientes', () =>{
    test('Teste do cálculo da IMC do ronaldo', () => {
        const paciente = new Paciente('Ronaldo', 95,1.80,90,110, 'M')
        expect(paciente.calcularIMC()).toBeCloseTo(29.32, 2)
    })
    test('classificação de IMC do Ronaldo', () => {
        const paciente = new Paciente('Ronaldo', 95,1.80,90,110, 'M')
        expect(paciente.classificarIMC()).toBe('Sobrepeso')
    })
    test('Teste do cálculo da RCQ do Ronaldo', () => {
        const paciente = new Paciente('Ronaldo', 95,1.80,90,110, 'M')
        expect(paciente.calcularRCQ()).toBeCloseTo(0.82,2)
    })
    test('classificação de RCQ do Ronaldo', () => {
        const paciente = new Paciente('Ronaldo', 95,1.80,90,110, 'M')
        expect(paciente.classificarRCQ()).toBe('Risco Baixo')
    })
})