<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;
use App\Models\Skill;
use App\Models\Experience;
use App\Models\Education;
use App\Models\skills;
use App\Models\interests;

class CreateSingleUserSeeder  extends Seeder
{
   public function run(): void
    {
         $user = User::create([
            'name' => 'MAIS BANI YASEEN',
            'title' => 'Software Developer | Computer Information Systems',
            'location' => 'Abu Dhabi',
            'email' => 'Maisbaniyaseen1@outlook.com',
            'password' => Hash::make('1111'),
            'summary' => 'Full Stack Developer with 4 years of experience in building scalable web and mobile applications. Proficient in Angular, Ionic, HTML, CSS, TypeScript and JavaScript, with back-end expertise in C# ASP.NET (Core & Framework), Laravel, MySQL, and PL/SQL. Skilled in API integration, database management, and Agile methodologies. Worked on finance-related applications, contributing to technical architecture and delivery.',
        ]);

         $skills = [
            'MySQL', 'PL/SQL', 'Agile', 'Oracle', 'PHP Laravel', 
            'JavaScript', 'TypeScript', 'ASP.NET Core', 'ASP.NET MVC', 
            'C#', 'OOP', 'Web API', 'Angular', 'Ionic', 
            'HTML', 'CSS', 'DDD MinimalAPI'
        ];
        
        foreach ($skills as $skillName) {
            skills::create([
                'user_id' => $user->id,  
                'name' => $skillName,
            ]);
        }

         Experience::create([
            'user_id' => $user->id,
            'title' => 'Full Stack Developer',
            'company' => 'Tahaluf AlEmarat',
            'period' => 'Sep 2021 - Aug 2025',
            'description' => 'Contributed to the development of finance-related web and mobile applications. Responsible for technical architecture, API development using C# and .NET Core, and front-end implementation with Angular and Ionic.'
        ]);

         Education::create([
            'user_id' => $user->id,
            'degree' => 'Bachelor of Computer Information Systems',
            'institution' => 'Yarmouk University',
            'year' => '2016 - 2021'
        ]);

         $projects = [
            'Finance Website and Application',
            'Car Governmental Application',
            'School and Private Teacher Finder Application'
        ];

        foreach ($projects as $project) {
            Interests::create([
                'user_id' => $user->id,
                'description' => $project,
            ]);
        }
    }
}