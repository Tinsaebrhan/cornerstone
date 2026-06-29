<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(["status" => "error", "message" => "Only POST requests allowed"]);
    exit;
}

$input = file_get_contents("php://input");
$data = json_decode($input, true);

if (!$data) {
    echo json_encode(["status" => "error", "message" => "Invalid JSON input"]);
    exit;
}

$to = "info@Ovid-tradehouse.com";
$subject = "New RFP Sourcing Request from " . ($data['legalIdentity'] ?? 'Unknown');

$message = "You have received a new Request for Proposal (RFP) sourcing request:\n\n";
$message .= "--- Corporate Profile ---\n";
$message .= "Enterprise Legal Identity: " . ($data['legalIdentity'] ?? 'N/A') . "\n";
$message .= "Primary Operating Market: " . ($data['operatingMarket'] ?? 'N/A') . "\n";
$message .= "Contact Person Name: " . ($data['contactName'] ?? 'N/A') . "\n";
$message .= "Contact Email: " . ($data['contactEmail'] ?? 'N/A') . "\n";
$message .= "Contact Phone: " . ($data['contactPhone'] ?? 'N/A') . "\n\n";

$message .= "--- Trade Stream Configuration ---\n";
$message .= "Service Stream: " . ($data['serviceStream'] ?? 'N/A') . "\n\n";

$message .= "--- Logistics & Volume Metrics ---\n";
$message .= "Estimated Commodity Volume: " . ($data['commodityVolume'] ?? 'N/A') . "\n";
$message .= "Incoterm Requirements: " . ($data['incoterms'] ?? 'N/A') . "\n";
$message .= "Target Delivery Corridor: " . ($data['deliveryCorridor'] ?? 'N/A') . "\n\n";
$message .= "Transaction ID: " . ($data['txId'] ?? 'N/A') . "\n";

$headers = "From: noreply@Ovid-tradehouse.com\r\n";
$headers .= "Reply-To: " . ($data['contactEmail'] ?? 'info@Ovid-tradehouse.com') . "\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

if (mail($to, $subject, $message, $headers)) {
    echo json_encode(["status" => "success", "message" => "RFP sent successfully"]);
} else {
    echo json_encode(["status" => "error", "message" => "Failed to send email via php mail()"]);
}
?>
