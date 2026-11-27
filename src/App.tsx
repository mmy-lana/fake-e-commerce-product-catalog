import React, { useState } from 'react';
import { Layout, Typography, Select, Flex, Badge, Space } from 'antd';
import { ShopOutlined, SortAscendingOutlined } from '@ant-design/icons';
import { useProducts } from './features/products/hooks/useProducts';
import { ProductGrid } from './features/products/components/ProductGrid';
import { ProductDetailModal } from './features/products/components/ProductDetailModal';
import { CategoryFilter } from './features/categories/components/CategoryFilter';
import { SearchBar } from './components/molecules/SearchBar';
import type { Product, SortOption } from './features/products/types';
import './App.css';

const { Header, Content, Footer } = Layout;
const { Title, Text, Paragraph } = Typography;

export const App: React.FC = () => {
  const {
    products,
    totalProductsCount,
    categories,
    loading,
    categoriesLoading,
    error,
    selectedCategory,
    searchQuery,
    sortBy,
    setSelectedCategory,
    setSearchQuery,
    setSortBy,
    refetch,
  } = useProducts();

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const handleOpenDetailModal = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseDetailModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <Layout style={{ minHeight: '100vh', background: '#f8fafc' }}>
      <Header className="catalog-header">
        <Flex align="center" gap="small">
          <ShopOutlined style={{ fontSize: '24px', color: '#1677ff' }} />
          <Title level={1} style={{ margin: 0, fontWeight: 700, letterSpacing: '-0.5px', fontSize: '20px', lineHeight: 1.4 }}>
            STOREFRONT
          </Title>
        </Flex>
        <Text type="secondary" style={{ fontSize: '13px' }}>
          Product Catalog Demo (No Cart)
        </Text>
      </Header>

      <div className="catalog-hero">
        <Title level={2} className="catalog-hero-title">
          Curated Product Collection
        </Title>
        <Paragraph className="catalog-hero-subtitle">
          Explore high-quality merchandise sourced directly from FakeStore API
        </Paragraph>
      </div>

      <Content className="catalog-container">
        <div className="filter-toolbar">
          <Flex vertical gap="medium">
            <Flex justify="space-between" align="center" wrap="wrap" gap="medium">
              <SearchBar value={searchQuery} onChange={setSearchQuery} />
              
              <Space size="middle" wrap>
                <CategoryFilter
                  categories={categories}
                  selectedCategory={selectedCategory}
                  onSelectCategory={setSelectedCategory}
                  loading={categoriesLoading}
                />

                <Space align="center">
                  <Text strong style={{ fontSize: '14px', color: '#595959' }}>
                    <SortAscendingOutlined style={{ marginRight: 6 }} />
                    Sort By:
                  </Text>
                  <Select<SortOption>
                    value={sortBy}
                    onChange={setSortBy}
                    aria-label="Sort products"
                    style={{ width: 160 }}
                    options={[
                      { label: 'Featured', value: 'default' },
                      { label: 'Price: Low to High', value: 'price-asc' },
                      { label: 'Price: High to Low', value: 'price-desc' },
                      { label: 'Highest Rated', value: 'rating-desc' },
                    ]}
                  />
                </Space>
              </Space>
            </Flex>

            <Flex align="center" justify="space-between" style={{ borderTop: '1px solid #f1f5f9', paddingTop: 12 }}>
              <Space>
                <Text type="secondary">Showing:</Text>
                <Badge count={products.length} showZero overflowCount={999} style={{ backgroundColor: '#1677ff' }} />
                <Text type="secondary">of {totalProductsCount} products</Text>
              </Space>
              
              {selectedCategory !== 'all' && (
                <Text type="secondary" style={{ fontSize: '13px' }}>
                  Active filter: <Text strong style={{ textTransform: 'capitalize' }}>{selectedCategory}</Text>
                </Text>
              )}
            </Flex>
          </Flex>
        </div>

        <ProductGrid
          products={products}
          loading={loading}
          error={error}
          onRetry={refetch}
          onSelectProduct={handleOpenDetailModal}
        />
      </Content>

      <ProductDetailModal
        product={selectedProduct}
        visible={isModalOpen}
        onClose={handleCloseDetailModal}
      />

      <Footer className="catalog-footer">
        STOREFRONT &copy; {new Date().getFullYear()} — Built with React, Ant Design & FakeStoreAPI
      </Footer>
    </Layout>
  );
};

export default App;