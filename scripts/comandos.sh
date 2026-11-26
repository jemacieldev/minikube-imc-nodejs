#!/usr/bin/env bash
# Executa os comandos pedidos na atividade e mostra a saída de cada um.
NS=appimc
for cmd in \
  "kubectl get pods --namespace $NS" \
  "kubectl get services --namespace $NS" \
  "kubectl get deployments --namespace $NS" \
  "kubectl get replicasets --namespace $NS" \
  "kubectl get pods -o yaml --namespace $NS" \
  "kubectl get services -o yaml --namespace $NS" \
  "kubectl describe pods --namespace $NS" \
  "kubectl describe services --namespace $NS"
do
  echo "================================================================"
  echo "\$ $cmd"
  echo "================================================================"
  $cmd
  echo
done
