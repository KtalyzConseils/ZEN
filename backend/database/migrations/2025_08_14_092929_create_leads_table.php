<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('leads', function (Blueprint $table) {
            $table->id();
            $table->string('fullname', 150);      // requis côté front
            $table->string('email', 191);          // requis côté front
            $table->string('phone', 30)->nullable();
            $table->string('company', 150)->nullable();
            $table->enum('source', ['REPORT', 'SIMULATOR', 'CONTACT', 'DIAGNOSTIC', 'WHATSAPP'])->nullable()->index();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('leads');
    }
};
