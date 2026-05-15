'use client';

import { NextStudio } from 'next-sanity/studio';
import config from '@/sanity.config'; // нам нужен файл конфигурации

export default function AdminPage() {
    return <NextStudio config={config} />;
}