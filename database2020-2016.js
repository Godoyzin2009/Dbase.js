// database.js - Concorrência Vestibular UEPG

const database= [
    { // ANO DE 2020
        ano: 2020,
        instituicao: "UEPG",
        curso: "Odontologia",
        candidatos: 455,
        vagas: 45,
        candidatosPorVaga: 10.11,
        notaMinima: 4009 ,
        salarioMedio: 5000.00
    },
    {
        ano: 2020,
        instituicao: "UEPG",
        curso: "Educação Física - Bacharelado",
        candidatos: 135,
        vagas: 37,
        candidatosPorVaga: 3.64,
        notaMinima: 2680,
        salarioMedio: 2500.00
    },
    {
        ano: 2020,
        instituicao: "UEPG",
        curso: "Engenharia de Software",
        candidatos: 224,
        vagas: 30,
        candidatosPorVaga: 7.46,
        notaMinima: 3437,
        salarioMedio: 6000.00
    },
    {
        ano: 2020,
        instituicao: "UEPG",
        curso: "Turismo",
        candidatos: 22,
        vagas: 30,
        candidatosPorVaga: 0.73,
        notaMinima: 2080,
        salarioMedio: 2600.00
    },
    {
        ano: 2020,
        instituicao: "UEPG",
        curso: "Zootecnia",
        candidatos: 112,
        vagas: 34,
        candidatosPorVaga: 3.29,
        notaMinima: 2536,
        salarioMedio: 4500.00
    },
    {
        ano: 2020,
        instituicao: "UEPG",
        curso: "Enfermagem",
        candidatos: 219,
        vagas: 30,
        candidatosPorVaga: 7.30,
        notaMinima: 3059,
        salarioMedio: 3800.00
    },
    { // ANO DE 2019
        ano: 2019,
        instituicao: "UEPG",
        curso: "Odontologia",
        candidatos: 648,
        vagas: 23,
        candidatosPorVaga: 28.17,
        notaMinima: 4237,
        salarioMedio: 4800.00
    },
    {
        ano: 2019,
        instituicao: "UEPG",
        curso: "Educação Física - Bacharelado",
        candidatos: 173,
        vagas: 19,
        candidatosPorVaga: 9.10,
        notaMinima: 3281,
        salarioMedio: 2400.00
    },
    {
        ano: 2019,
        instituicao: "UEPG",
        curso: "Engenharia de Software",
        candidatos: 194,
        vagas: 15,
        candidatosPorVaga: 12.93,
        notaMinima: 3704,
        salarioMedio: 5500.00
    },
    {
        ano: 2019,
        instituicao: "UEPG",
        curso: "Turismo",
        candidatos: 43,
        vagas: 15,
        candidatosPorVaga: 2.86,
        notaMinima: 3015,
        salarioMedio: 2500.00
    },
    {
        ano: 2019,
        instituicao: "UEPG",
        curso: "Zootecnia",
        candidatos: 135,
        vagas: 17,
        candidatosPorVaga: 7.94,
        notaMinima: 3019,
        salarioMedio: 4200.00
    },
    {
        ano: 2019,
        instituicao: "UEPG",
        curso: "Enfermagem",
        candidatos: 311,
        vagas: 15,
        candidatosPorVaga: 20.73,
        notaMinima: 3701,
        salarioMedio: 3500.00
    },
    { // ANO DE 2018
        ano: 2018,
        instituicao: "UEPG",
        curso: "Odontologia",
        candidatos: 441,
        vagas: 22,
        candidatosPorVaga: 20.04,
        notaMinima: 3887,
        salarioMedio: 4600.00
    },
    {
        ano: 2018,
        instituicao: "UEPG",
        curso: "Educação Física - Bacharelado",
        candidatos: 158,
        vagas: 18,
        candidatosPorVaga: 8.77,
        notaMinima: 2792,
        salarioMedio: 2300.00
    },
    {
        ano: 2018,
        instituicao: "UEPG",
        curso: "Engenharia de Software",
        candidatos: 170,
        vagas: 30,
        candidatosPorVaga: 5.66,
        notaMinima: 3172,
        salarioMedio: 5000.00
    },
    {
        ano: 2018,
        instituicao: "UEPG",
        curso: "Turismo",
        candidatos: 33,
        vagas: 18,
        candidatosPorVaga: 1.83,
        notaMinima: 3404,
        salarioMedio: 2400.00
    },
    {
        ano: 2018,
        instituicao: "UEPG",
        curso: "Zootecnia",
        candidatos: 125,
        vagas: 17,
        candidatosPorVaga: 7.35,
        notaMinima: 3097,
        salarioMedio: 4000.00
    },
    {
        ano: 2018,
        instituicao: "UEPG",
        curso: "Enfermagem",
        candidatos: 223,
        vagas: 15,
        candidatosPorVaga: 14.86,
        notaMinima: 3594,
        salarioMedio: 3400.00
    },
    { // ANO DE 2017 
        ano: 2017,
        instituicao: "UEPG",
        curso: "Odontologia",
        candidatos: 810,
        vagas: 23,
        candidatosPorVaga: 35.21,
        notaMinima: 3623,
        salarioMedio: 4400.00
    },
    {
        ano: 2017,
        instituicao: "UEPG",
        curso: "Educação Física - Bacharelado",
        candidatos: 164,
        vagas: 19,
        candidatosPorVaga: 8.63,
        notaMinima: 2550,
        salarioMedio: 2200.00
    },
    {
        ano: 2017,
        instituicao: "UEPG",
        curso: "Engenharia de Software",
        candidatos: 199,
        vagas: 15,
        candidatosPorVaga: 13.26,
        notaMinima: 3018,
        salarioMedio: 4800.00
    },
    {
        ano: 2017,
        instituicao: "UEPG",
        curso: "Turismo",
        candidatos: 46,
        vagas: 12,
        candidatosPorVaga: 3.83,
        notaMinima: 2345,
        salarioMedio: 2300.00
    },
    {
        ano: 2017,
        instituicao: "UEPG",
        curso: "Zootecnia",
        candidatos: 166,
        vagas: 17,
        candidatosPorVaga: 9.76,
        notaMinima: 2642,
        salarioMedio: 3800.00
    },
    {
        ano: 2017,
        instituicao: "UEPG",
        curso: "Enfermagem",
        candidatos: 341,
        vagas: 15,
        candidatosPorVaga: 22.73,
        notaMinima: 3427,
        salarioMedio: 3200.00
    },
    { // ANO DE 2016
        ano: 2016,
        instituicao: "UEPG",
        curso: "Odontologia",
        candidatos: 753,
        vagas: 23,
        candidatosPorVaga: 32.73,
        notaMinima: 4196,
        salarioMedio: 4200.00
    },
    {
        ano: 2016,
        instituicao: "UEPG",
        curso: "Educação Física - Bacharelado",
        candidatos: 203,
        vagas: 19,
        candidatosPorVaga: 10.68,
        notaMinima: 2787,
        salarioMedio: 2100.00
    },
    {
        ano: 2016,
        instituicao: "UEPG",
        curso: "Engenharia de Software",
        candidatos: 204,
        vagas: 16,
        candidatosPorVaga: 12.75,
        notaMinima: 3313,
        salarioMedio: 4500.00
    },
    {
        ano: 2016,
        instituicao: "UEPG",
        curso: "Turismo",
        candidatos: 53,
        vagas: 16,
        candidatosPorVaga: 3.31,
        notaMinima: 2245,
        salarioMedio: 2200.00
    },
    {
        ano: 2016,
        instituicao: "UEPG",
        curso: "Zootecnia",
        candidatos: 192,
        vagas: 18,
        candidatosPorVaga: 10.66,
        notaMinima: 3112,
        salarioMedio: 3600.00
    },
    {
        ano: 2016,
        instituicao: "UEPG",
        curso: "Enfermagem",
        candidatos: 255,
        vagas: 16,
        candidatosPorVaga: 15.93,
        notaMinima: 3272,
        salarioMedio: 3000.00
  }
];
