# Calculadora de IMC em Node.js no Minikube

Atividade da disciplina **Desenvolvimento de Sistemas em Nuvem** (Centro Universitário Belas Artes) · Jéssica Maciel da Silva · RA 24215046

Aplicação Node.js (somente módulos nativos) que serve a calculadora de IMC de CHAVES (2024), empacotada em Docker e implantada no Minikube, no namespace `appimc`.

## Estrutura

| Caminho | Conteúdo |
|---|---|
| `app/server.js` | Servidor HTTP em Node.js (rotas `/`, `/health` e `/pod`) |
| `app/public/index.html` | Calculadora de IMC (HTML, CSS e JavaScript) |
| `app/Dockerfile` | Imagem `node:20-alpine` |
| `k8s/` | Namespace, Deployment (2 réplicas) e Service NodePort |
| `scripts/comandos.sh` | Executa os comandos `kubectl` pedidos na atividade |
| `.github/workflows/minikube-imc.yml` | Roda tudo automaticamente no GitHub Actions |

## Rodar no seu computador

```bash
minikube start
minikube image build -t imc-app:1.0 app
kubectl apply -f k8s/
kubectl rollout status deployment/imc-app -n appimc
minikube service imc-service -n appimc
```

Referência: CHAVES, Francisco. *Uma calculadora de IMC em JavaScript/HTML/CSS.* Disponível em: https://franciscochaves.com.br/blog/calcule-imc-com-javascript/.
