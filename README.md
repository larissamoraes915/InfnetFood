# InfnetFood - Delivery (Centro RJ)

Este projeto consiste em um aplicativo de delivery desenvolvido em React Native. A aplicação simula o fluxo completo de um serviço de pedidos, desde a autenticação do usuário até a finalização da compra.

## Funcionalidades Implementadas

### Gestão de Estado e Navegação

* Estrutura de navegação utilizando Stack Navigator, separando o fluxo de autenticação das áreas acessíveis ao usuário autenticado.
* Uso da Context API para gerenciamento global de estado, incluindo autenticação, carrinho de compras e tema da aplicação.

### Interface e Experiência do Usuário

* Interfaces desenvolvidas com componentes nativos, com adaptação para diferentes tamanhos de tela em Android e iOS.
* Implementação de modo escuro (dark mode) com persistência de preferência utilizando AsyncStorage.
* Renderização eficiente de listas com FlatList para exibição de categorias, produtos e pedidos.

### Integrações e APIs

* Integração com recursos de geolocalização, exibindo um mapa com unidades localizadas no Centro do Rio de Janeiro.
* Consumo da API ViaCEP para preenchimento automático de dados de endereço.
* Implementação de notificações locais para atualização de status dos pedidos.

## Tecnologias Utilizadas

* React Native com Expo
* React Navigation
* Expo Maps
* Expo Notifications
* AsyncStorage

## Instruções para Execução

1. Clonar o repositório
2. Instalar as dependências:

```bash id="d7l2km"
npm install
```

3. Iniciar o projeto:

```bash id="c9y3af"
npx expo start
```

4. Executar a aplicação:

* Utilizar o aplicativo Expo Go no dispositivo móvel
* Ou rodar em um emulador

Autoria

Larissa de Moraes Costa

Larissa de Moraes Costa
Infnet - 2026
