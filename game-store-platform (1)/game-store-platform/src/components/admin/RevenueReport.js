import React, { useState } from 'react';
import { TrendingUp, TrendingDown, DollarSign, Calendar, Download } from 'lucide-react';

const RevenueReport = ({ revenueData = {} }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const mockData = {
    currentMonth: 15420.50,
    previousMonth: 13250.75,
    currentYear: 125430.50,
    previousYear: 98750.25,
    topGames: [
      { title: 'Cyber Adventure', revenue: 4680.00, sales: 156 },
      { title: 'Fantasy Quest', revenue: 3920.00, sales: 98 },
      { title: 'Racing Pro', revenue: 2340.00, sales: 78 },
      { title: 'Strategy Empire', revenue: 1890.00, sales: 54 },
      { title: 'Puzzle Master', revenue: 1560.00, sales: 104 }
    ],
    monthlyData: [
      { month: 'Jan', revenue: 8500 },
      { month: 'Fev', revenue: 9200 },
      { month: 'Mar', revenue: 11800 },
      { month: 'Abr', revenue: 10500 },
      { month: 'Mai', revenue: 13250 },
      { month: 'Jun', revenue: 15420 }
    ]
  };

  const calculateGrowth = (current, previous) => {
    const growth = ((current - previous) / previous) * 100;
    return {
      percentage: Math.abs(growth).toFixed(1),
      isPositive: growth > 0
    };
  };

  const monthlyGrowth = calculateGrowth(mockData.currentMonth, mockData.previousMonth);
  const yearlyGrowth = calculateGrowth(mockData.currentYear, mockData.previousYear);

  const handleExportReport = () => {
    alert('Relatório exportado com sucesso!');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-foreground">Relatório de Receita</h3>
        <div className="flex items-center gap-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="week">Esta Semana</option>
            <option value="month">Este Mês</option>
            <option value="quarter">Este Trimestre</option>
            <option value="year">Este Ano</option>
          </select>
          <button
            onClick={handleExportReport}
            className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2"
          >
            <Download className="h-4 w-4" />
            Exportar
          </button>
        </div>
      </div>

      {/* Revenue Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-card rounded-lg p-6 border border-border">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-muted-foreground">Receita Mensal</p>
            <DollarSign className="h-5 w-5 text-green-500" />
          </div>
          <p className="text-2xl font-bold text-card-foreground mb-1">
            {formatCurrency(mockData.currentMonth)}
          </p>
          <div className="flex items-center gap-1">
            {monthlyGrowth.isPositive ? (
              <TrendingUp className="h-4 w-4 text-green-500" />
            ) : (
              <TrendingDown className="h-4 w-4 text-red-500" />
            )}
            <span className={`text-sm ${monthlyGrowth.isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {monthlyGrowth.percentage}% vs mês anterior
            </span>
          </div>
        </div>

        <div className="bg-card rounded-lg p-6 border border-border">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-muted-foreground">Receita Anual</p>
            <Calendar className="h-5 w-5 text-blue-500" />
          </div>
          <p className="text-2xl font-bold text-card-foreground mb-1">
            {formatCurrency(mockData.currentYear)}
          </p>
          <div className="flex items-center gap-1">
            {yearlyGrowth.isPositive ? (
              <TrendingUp className="h-4 w-4 text-green-500" />
            ) : (
              <TrendingDown className="h-4 w-4 text-red-500" />
            )}
            <span className={`text-sm ${yearlyGrowth.isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {yearlyGrowth.percentage}% vs ano anterior
            </span>
          </div>
        </div>

        <div className="bg-card rounded-lg p-6 border border-border">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-muted-foreground">Ticket Médio</p>
            <DollarSign className="h-5 w-5 text-purple-500" />
          </div>
          <p className="text-2xl font-bold text-card-foreground mb-1">R$ 28,50</p>
          <p className="text-sm text-muted-foreground">Por transação</p>
        </div>

        <div className="bg-card rounded-lg p-6 border border-border">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-muted-foreground">Comissão Plataforma</p>
            <TrendingUp className="h-5 w-5 text-orange-500" />
          </div>
          <p className="text-2xl font-bold text-card-foreground mb-1">R$ 4,626</p>
          <p className="text-sm text-muted-foreground">30% da receita total</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Revenue Chart */}
        <div className="bg-card rounded-lg p-6 border border-border">
          <h4 className="text-lg font-semibold text-card-foreground mb-4">Receita Mensal</h4>
          <div className="space-y-3">
            {mockData.monthlyData.map((data, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{data.month}</span>
                <div className="flex items-center gap-3 flex-1 mx-4">
                  <div className="flex-1 bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full"
                      style={{ width: `${(data.revenue / 16000) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-card-foreground">
                    {formatCurrency(data.revenue)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Games by Revenue */}
        <div className="bg-card rounded-lg p-6 border border-border">
          <h4 className="text-lg font-semibold text-card-foreground mb-4">Top Jogos por Receita</h4>
          <div className="space-y-4">
            {mockData.topGames.map((game, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium text-card-foreground">{game.title}</p>
                    <p className="text-xs text-muted-foreground">{game.sales} vendas</p>
                  </div>
                </div>
                <span className="font-semibold text-card-foreground">
                  {formatCurrency(game.revenue)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detailed Table */}
      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <div className="p-6 border-b border-border">
          <h4 className="text-lg font-semibold text-card-foreground">Detalhamento por Jogo</h4>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="text-left p-4 font-medium text-muted-foreground">Jogo</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Vendas</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Receita Bruta</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Comissão (30%)</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Receita Líquida</th>
              </tr>
            </thead>
            <tbody>
              {mockData.topGames.map((game, index) => {
                const commission = game.revenue * 0.3;
                const netRevenue = game.revenue - commission;
                
                return (
                  <tr key={index} className="border-t border-border">
                    <td className="p-4 font-medium text-card-foreground">{game.title}</td>
                    <td className="p-4 text-card-foreground">{game.sales}</td>
                    <td className="p-4 text-card-foreground">{formatCurrency(game.revenue)}</td>
                    <td className="p-4 text-card-foreground">{formatCurrency(commission)}</td>
                    <td className="p-4 text-card-foreground">{formatCurrency(netRevenue)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RevenueReport;

