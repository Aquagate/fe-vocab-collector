/**
 * アプリルーター
 */
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './layout';
import { CollectionHome } from '../pages/CollectionHome';
import { CategoryPage } from '../pages/Category';
import { TermDetail } from '../pages/TermDetail';
import { Search } from '../pages/Search';
import { Study } from '../pages/Study';
import { PackOpen } from '../pages/PackOpen';

export function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layout />}>
                    <Route path="/" element={<CollectionHome />} />
                    <Route path="/category/:id" element={<CategoryPage />} />
                    <Route path="/term/:id" element={<TermDetail />} />
                    <Route path="/search" element={<Search />} />
                    <Route path="/study" element={<Study />} />
                    <Route path="/pack" element={<PackOpen />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}
