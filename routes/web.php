<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome', ['page' => 'home']);
})->name('home');

Route::get('/portofolio', function () {
    return view('welcome', ['page' => 'portfolio']);
})->name('portfolio');

Route::get('/kontak', function () {
    return view('welcome', ['page' => 'contact']);
})->name('contact');
