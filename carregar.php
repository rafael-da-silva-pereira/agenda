<?php
// Lê o arquivo JSON e retorna os compromissos
$file = "agenda.json";

if (file_exists($file)) {
    echo file_get_contents($file);
} else {
    echo json_encode([]);
}
?>
