# 🛡️ Desafio: Escrevendo as Classes de um Jogo

Este repositório contém a resolução do desafio prático proposto pela **DIO (Digital Innovation One)**, focado em fundamentar os conceitos de Programação Orientada a Objetos (POO) utilizando JavaScript.

## 📝 Objetivo
O objetivo foi criar uma classe genérica que represente um herói de uma aventura e que possua propriedades como nome, idade e tipo, além de um método de ataque que varia conforme a classe escolhida.

## 🚀 Tecnologias e Conceitos Utilizados
* **Linguagem:** JavaScript (ES6+)
* **POO:** Classes e Objetos
* **Estruturas de Decisão:** `if`, `else if` e `else`
* **Template Strings:** Para interpolação de variáveis

## 🛠️ Regras de Negócio
O método `atacar()` identifica o tipo do herói e atribui o ataque correto conforme a tabela abaixo:

| Tipo | Ataque |
| :--- | :--- |
| **Mago** | Magia |
| **Guerreiro** | Espada |
| **Monge** | Artes Marciais |
| **Ninja** | Shuriken |
| **Qualquer outro** | Mão |
