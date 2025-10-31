<?php
// Recebe o JSON enviado pelo fetch() e salva em um arquivo
$data = json_decode(file_get_contents("php://input"), true);

// Nome do arquivo onde serão armazenados os compromissos
$file = "agenda.json";

// Lê compromissos existentes
if (file_exists($file)) {
    $agenda = json_decode(file_get_contents($file), true);
} else {
    $agenda = [];
}

// Adiciona o novo item
$agenda[] = $data;

// Salva o arquivo atualizado
file_put_contents($file, json_encode($agenda, JSON_PRETTY_PRINT));

// Retorna resposta JSON
echo json_encode(["status" => "ok", "mensagem" => "Compromisso salvo com sucesso!"]);
?>
