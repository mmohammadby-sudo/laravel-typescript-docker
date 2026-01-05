<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class skills extends Model
{
    protected $fillable = [
        'userID',
        'name'
    ];



    public function users()
    {
        return $this->belongsTo(User::class);
    }
}
