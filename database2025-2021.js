// database.js - Concorrência Vestibular UEPG
/* NOMES DO GRUPO
11 - Guilherme Godoy
01 - Antonio Wesley
24 - Pedro Nathan
27 - Natasha Alexandra */

const database = [
    { // ANO DE 2025
        ano: 2025,
        instituicao: "UEPG",
        curso: "Odontologia",
        candidatos: 315,
        vagas: 33,
        candidatosPorVaga: 9.54,
        notaMinima: 3646,
        salarioMedio: 6000.00
    },
    {
        ano: 2025,
        instituicao: "UEPG",
        curso: "Educação Física - Bacharelado",
        candidatos: 179,         
        vagas: 33,        
        candidatosPorVaga: 5.42,
        notaMinima: 3554,
        salarioMedio: 3100.00
    },
    {
        ano: 2025,
        instituicao: "UEPG",
        curso: "Engenharia de Software",
        candidatos: 375,      
        vagas: 24,               
        candidatosPorVaga: 15.62,
        notaMinima: 4706,
        salarioMedio: 8000.00
    },
    {
        ano: 2025,
        instituicao: "UEPG",
        curso: "Turismo",
        candidatos: 5,         
        vagas: 22,             
        candidatosPorVaga: 0.22, 
        notaMinima: 1987,
        salarioMedio: 3400.00
    },
    {
        ano: 2025,
        instituicao: "UEPG",
        curso: "Zootecnia",
        candidatos: 130,        
        vagas: 27,            
        candidatosPorVaga: 4.81, 
        notaMinima: 3380,
        salarioMedio: 5600.00
    },
    {
        ano: 2025,
        instituicao: "UEPG",
        curso: "Enfermagem",
        candidatos: 127,    
        vagas: 27,           
        candidatosPorVaga: 4.70,
        notaMinima: 3430,
        salarioMedio: 4700.00
    },
    { // ANO DE 2024
        ano: 2024,
        instituicao: "UEPG",
        curso: "Odontologia",
        candidatos: 270,
        vagas: 33,
        candidatosPorVaga: 8.18,
        notaMinima: 4266,
        salarioMedio: 4230.00
    },
    {
        ano: 2024,
        instituicao: "UEPG",
        curso: "Educação Física - Bacharelado",
        candidatos: 162,
        vagas: 33,
        candidatosPorVaga: 4.90,
        notaMinima: 3278,
        salarioMedio: 2200.00
    },
    {
        ano: 2024,
        instituicao: "UEPG",
        curso: "Engenharia de Software",
        candidatos: 374,
        vagas: 24,
        candidatosPorVaga: 15.58,
        notaMinima: 4692,
        salarioMedio: 6000.00
    },
    {
        ano: 2024,
        instituicao: "UEPG",
        curso: "Turismo",
        candidatos: 15,
        vagas: 22,
        candidatosPorVaga: 0.68,
        notaMinima: 2434,
        salarioMedio: 2700.00
    },
    {
        ano: 2024,
        instituicao: "UEPG",
        curso: "Zootecnia",
        candidatos: 105,
        vagas: 27,
        candidatosPorVaga: 3.88,
        notaMinima: 3033,
        salarioMedio: 3200.00
    },
    {
        ano: 2024,
        instituicao: "UEPG",
        curso: "Enfermagem",
        candidatos: 166,
        vagas: 27,
        candidatosPorVaga: 6.14,
        notaMinima: 3414,
        salarioMedio: 4750.00
    },
    { // ANO DE 2023
        ano: 2023,
        instituicao: "UEPG",
        curso: "Odontologia",
        candidatos: 269,
        vagas: 45,
        candidatosPorVaga: 5.98,
        notaMinima: 4274,
        salarioMedio: 5800.00
    },
    {
        ano: 2023,
        instituicao: "UEPG",
        curso: "Educação Física - Bacharelado",
        candidatos: 130,
        vagas: 37,
        candidatosPorVaga: 3.51, 
        notaMinima: 3257,
        salarioMedio: 2900.00
    },
    {
        ano: 2023,
        instituicao: "UEPG",
        curso: "Engenharia de Software",
        candidatos: 346,
        vagas: 30,
        candidatosPorVaga: 11.53,
        notaMinima: 4568,
        salarioMedio: 7500.00
    },
    {
        ano: 2023,
        instituicao: "UEPG",
        curso: "Turismo",
        candidatos: 16,
        vagas: 30,
        candidatosPorVaga: 0.53,
        notaMinima: 1406,
        salarioMedio: 3200.00
    },
    {
        ano: 2023,
        instituicao: "UEPG",
        curso: "Zootecnia",
        candidatos: 104,
        vagas: 34,
        candidatosPorVaga: 3.06,
        notaMinima: 2857,
        salarioMedio: 5200.00
    },
    {
        ano: 2023,
        instituicao: "UEPG",
        curso: "Enfermagem",
        candidatos: 160,
        vagas: 30,
        candidatosPorVaga: 5.33,
        notaMinima: 3426,
        salarioMedio: 4500.00
    },
    {// ANO DE 2022
        ano: 2022,
        instituicao: "UEPG",
        curso: "Odontologia",
        candidatos: 312,
        vagas: 45,
        candidatosPorVaga: 6.93,
        notaMinima: 4026,
        salarioMedio: 5500.00
    },
    {
        ano: 2022,
        instituicao: "UEPG",
        curso: "Educação Física - Bacharelado",
        candidatos: 151,
        vagas: 37,
        candidatosPorVaga: 4.08,
        notaMinima: 3009,
        salarioMedio: 2800.00
    },
    {
        ano: 2022,
        instituicao: "UEPG",
        curso: "Engenharia de Software",
        candidatos: 411,
        vagas: 30,
        candidatosPorVaga: 13.7,
        notaMinima: 4368,
        salarioMedio: 7000.00
    },
    {
        ano: 2022,
        instituicao: "UEPG",
        curso: "Turismo",
        candidatos: 23,
        vagas: 30,
        candidatosPorVaga: 0.76,
        notaMinima: 1848,
        salarioMedio: 3000.00
    },
    {
        ano: 2022,
        instituicao: "UEPG",
        curso: "Zootecnia",
        candidatos: 113,
        vagas: 34,
        candidatosPorVaga: 3.32,
        notaMinima: 2794,
        salarioMedio: 5000.00
    },
    {
        ano: 2022,
        instituicao: "UEPG",
        curso: "Enfermagem",
        candidatos: 193,
        vagas: 30,
        candidatosPorVaga: 6.43,
        notaMinima: 3304,
        salarioMedio: 4200.00
    },
    { // ANO DE 2021
        ano: 2021,
        instituicao: "UEPG",
        curso: "Odontologia",
        candidatos: 425,
        vagas: 23,
        candidatosPorVaga: 18.47,
        notaMinima: 4413,
        salarioMedio: 5200.00
    },
    {
        ano: 2021,
        instituicao: "UEPG",
        curso: "Educação Física - Bacharelado",
        candidatos: 104,
        vagas: 19,
        candidatosPorVaga: 5.47,
        notaMinima: 2907,
        salarioMedio: 2600.00
    },
    {
        ano: 2021,
        instituicao: "UEPG",
        curso: "Engenharia de Software",
        candidatos: 273,
        vagas: 15,
        candidatosPorVaga: 18.2,
        notaMinima: 4193,
        salarioMedio: 6500.00
    },
    {
        ano: 2021,
        instituicao: "UEPG",
        curso: "Turismo",
        candidatos: 14,
        vagas: 15,
        candidatosPorVaga: 0.93,
        notaMinima: 2243,
        salarioMedio: 2800.00
    },
    {
        ano: 2021,
        instituicao: "UEPG",
        curso: "Zootecnia",
        candidatos: 117,
        vagas: 17,
        candidatosPorVaga: 6.88,
        notaMinima: 3077,
        salarioMedio: 4800.00
    },
    {
        ano: 2021,
        instituicao: "UEPG",
        curso: "Enfermagem",
        candidatos: 268,
        vagas: 15,
        candidatosPorVaga: 17.86,
        notaMinima: 3739,
        salarioMedio: 4000.00
  }
]