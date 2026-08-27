<?php

require __DIR__ . '/vendor/autoload.php';
$app = require __DIR__ . '/bootstrap/app.php';
$app->make(\Illuminate\Contracts\Console\Kernel::class)->bootstrap();

$start = microtime(true);
$stories = \App\Models\Story::published()
    ->with(['heroMedia', 'category', 'country', 'place', 'author'])
    ->orderByDesc('published_at')
    ->take(3)
    ->get();
$ms = round((microtime(true) - $start) * 1000);

echo "Count: " . $stories->count() . PHP_EOL;
echo "Time: {$ms}ms" . PHP_EOL;
foreach ($stories as $s) {
    echo " - {$s->title}" . PHP_EOL;
}
