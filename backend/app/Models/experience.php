<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class experience extends Model
{
    protected $fillable = ['userID', 'title', 'company', 'period', 'description'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
