import { useState } from 'react';
import { Server, Printer, CreditCard, ShoppingCart, Users, Database, ArrowRight, ShieldCheck, Activity, Code, Layout, Lock, Zap, GitBranch, Cloud, HardDrive, Cpu, FileJson, Terminal } from 'lucide-react';

export default function Documentation() {
    const [activeTab, setActiveTab] = useState<'overview' | 'backend' | 'api' | 'database' | 'security'>('overview');

    const FlowArrow = () => (
        <div className="hidden md:flex flex-col items-center justify-center px-4 text-gray-300 dark:text-slate-600">
            <ArrowRight className="w-6 h-6" />
        </div>
    );

    const FlowStep = ({ icon: Icon, title, desc, color }: { icon: any, title: string, desc: string, color: string }) => (
        <div className="flex-1 p-6 bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
            <div className={`absolute top-0 left-0 w-1 h-full ${color}`} />
            <div className="mb-4">
                <div className={`w-12 h-12 rounded-lg ${color.replace('bg-', 'bg-opacity-10 bg-')} flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
                </div>
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">{desc}</p>
        </div>
    );

    const CodeBlock = ({ title, code }: { title: string, code: string }) => (
        <div className="bg-slate-900 rounded-lg overflow-hidden border border-slate-700">
            <div className="px-4 py-2 bg-slate-800 border-b border-slate-700 flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-mono text-gray-300">{title}</span>
            </div>
            <pre className="p-4 overflow-x-auto text-xs">
                <code className="text-emerald-400 font-mono">{code}</code>
            </pre>
        </div>
    );

    return (
        <div className="space-y-8 max-w-7xl mx-auto pb-12">
            {/* Header */}
            <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Technical Documentation</h2>
                <p className="text-gray-600 dark:text-gray-400 text-lg">
                    Enterprise-grade monolithic Django application for amusement park billing and management.
                </p>
            </div>

            {/* Tab Navigation */}
            <div className="flex gap-2 overflow-x-auto pb-2 border-b border-gray-200 dark:border-slate-700">
                {[
                    { id: 'overview', label: 'Application Overview', icon: Layout },
                    { id: 'backend', label: 'Django Apps & Modules', icon: Server },
                    { id: 'api', label: 'API Reference', icon: Code },
                    { id: 'database', label: 'Database Schema', icon: Database },
                    { id: 'security', label: 'Security', icon: Lock },
                ].map((tab) => {
                    const Icon = tab.icon;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as any)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                                activeTab === tab.id
                                    ? 'bg-emerald-500 text-white shadow-lg'
                                    : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-slate-700'
                            }`}
                        >
                            <Icon className="w-4 h-4" />
                            <span className="whitespace-nowrap">{tab.label}</span>
                        </button>
                    );
                })}
            </div>

            {/* System Overview Tab */}
            {activeTab === 'overview' && (
                <div className="space-y-8 animate-fade-in">
                    {/* Transaction Flow */}
                    <div className="space-y-6">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                            <Activity className="w-5 h-5 text-emerald-500" />
                            Core Transaction Workflow
                        </h3>
                        
                        <div className="bg-gray-50 dark:bg-slate-900/50 p-8 rounded-2xl border border-gray-200 dark:border-slate-800 overflow-x-auto">
                            <div className="flex flex-col md:flex-row gap-4 min-w-[800px]">
                                <FlowStep icon={Users} title="Guest Arrival" desc="Client request initiated via POS terminal or mobile app" color="bg-blue-500" />
                                <FlowArrow />
                                <FlowStep icon={ShoppingCart} title="Order Creation" desc="Django view processes order creation" color="bg-purple-500" />
                                <FlowArrow />
                                <FlowStep icon={CreditCard} title="Payment Gateway" desc="Stripe/Square integration with 3D-Secure authentication" color="bg-emerald-500" />
                                <FlowArrow />
                                <FlowStep icon={Printer} title="Ticket Generation" desc="QR code created & sent to thermal printer queue" color="bg-orange-500" />
                                <FlowArrow />
                                <FlowStep icon={Database} title="Data Persistence" desc="Django ORM saves to PostgreSQL + signals triggered" color="bg-cyan-500" />
                            </div>
                        </div>
                    </div>

                    {/* Architecture Diagram */}
                    <div className="space-y-6">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                            <GitBranch className="w-5 h-5 text-blue-500" />
                            Monolithic Application Structure
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {[
                                { name: 'Ticketing App', icon: Printer, tech: 'Django App Module', port: '/tickets/', color: 'bg-purple-500' },
                                { name: 'POS App', icon: ShoppingCart, tech: 'Django App Module', port: '/pos/', color: 'bg-emerald-500' },
                                { name: 'Payments App', icon: CreditCard, tech: 'Django App Module', port: '/payments/', color: 'bg-yellow-500' },
                                { name: 'Inventory App', icon: Database, tech: 'Django App Module', port: '/inventory/', color: 'bg-orange-500' },
                                { name: 'Analytics App', icon: Activity, tech: 'Django App Module', port: '/analytics/', color: 'bg-cyan-500' },
                                { name: 'Core App', icon: Server, tech: 'Django App Module', port: '/core/', color: 'bg-blue-500' },
                            ].map((service) => {
                                const Icon = service.icon;
                                return (
                                    <div key={service.name} className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700">
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className={`p-2 rounded-lg ${service.color} bg-opacity-10`}>
                                                <Icon className={`w-5 h-5 ${service.color.replace('bg-', 'text-')}`} />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-gray-900 dark:text-white">{service.name}</h4>
                                                <p className="text-xs text-gray-500 font-mono">{service.port}</p>
                                            </div>
                                        </div>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">{service.tech}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}

            {/* Backend Services Tab */}
            {activeTab === 'backend' && (
                <div className="space-y-8 animate-fade-in">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Django Application Modules</h3>
                    
                    {/* Ticketing Service */}
                    <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6 space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                                <Printer className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-gray-900 dark:text-white">Ticketing App</h4>
                                <p className="text-sm text-gray-500 font-mono">tickets/</p>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <p className="text-sm text-gray-600 dark:text-gray-400"><strong>Technology:</strong> Django 5.0, Django REST Framework 3.14, Python 3.11</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400"><strong>Database:</strong> PostgreSQL 15 (tickets, pricing_rules, season_passes)</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400"><strong>Responsibilities:</strong></p>
                            <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1 ml-4">
                                <li>Ticket creation and validation (Django Models & Serializers)</li>
                                <li>QR code generation (python-qrcode library)</li>
                                <li>Dynamic pricing calculation using custom manager methods</li>
                                <li>Season pass management with Model inheritance</li>
                                <li>Celery tasks for thermal printer integration</li>
                            </ul>
                        </div>
                        <CodeBlock 
                            title="settings.py Configuration" 
                            code={`# Django Settings
DEBUG = False
ALLOWED_HOSTS = ['api.funpark.com']

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': 'ticketing_db',
        'USER': 'postgres',
        'PASSWORD': os.environ.get('DB_PASSWORD'),
        'HOST': 'postgres',
        'PORT': '5432',
    }
}

REDIS_URL = 'redis://redis:6379/0'
CELERY_BROKER_URL = 'redis://redis:6379/1'
SECRET_KEY = os.environ.get('DJANGO_SECRET_KEY')`} 
                        />
                    </div>

                    {/* POS Service */}
                    <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6 space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
                                <ShoppingCart className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-gray-900 dark:text-white">POS App</h4>
                                <p className="text-sm text-gray-500 font-mono">pos/</p>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <p className="text-sm text-gray-600 dark:text-gray-400"><strong>Technology:</strong> Django 5.0, Django REST Framework, Channels (WebSockets)</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400"><strong>Database:</strong> PostgreSQL 15 (orders, line_items, transactions)</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400"><strong>Responsibilities:</strong></p>
                            <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1 ml-4">
                                <li>Product catalog management (Django Admin customization)</li>
                                <li>Shopping cart operations using Django sessions</li>
                                <li>Order creation with Django transactions (atomic)</li>
                                <li>Receipt generation using ReportLab PDF library</li>
                                <li>Returns and refunds with custom model managers</li>
                                <li>Real-time updates via Django Channels</li>
                            </ul>
                        </div>
                    </div>

                    {/* Payment Service */}
                    <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6 space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
                                <CreditCard className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-gray-900 dark:text-white">Payments App</h4>
                                <p className="text-sm text-gray-500 font-mono">payments/</p>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <p className="text-sm text-gray-600 dark:text-gray-400"><strong>Technology:</strong> Django 5.0, Stripe Python SDK, django-payments</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400"><strong>Database:</strong> PostgreSQL 15 (encrypted payment_tokens, transaction_logs)</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400"><strong>Responsibilities:</strong></p>
                            <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1 ml-4">
                                <li>Payment gateway integration (django-stripe, django-paypal)</li>
                                <li>Card tokenization using django-fernet-fields (PCI-DSS)</li>
                                <li>EMV chip card processing via payment provider APIs</li>
                                <li>3D-Secure authentication with SCA compliance</li>
                                <li>Fraud detection using scikit-learn models</li>
                                <li>Chargeback management with custom signals</li>
                                <li>Multi-currency support using django-money</li>
                            </ul>
                        </div>
                    </div>
                </div>
            )}

            {/* API Reference Tab */}
            {activeTab === 'api' && (
                <div className="space-y-8 animate-fade-in">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">RESTful API Endpoints</h3>
                    
                    <div className="space-y-6">
                        {/* Ticketing API */}
                        <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 overflow-hidden">
                            <div className="px-6 py-4 bg-purple-50 dark:bg-purple-900/20 border-b border-gray-200 dark:border-slate-700">
                                <h4 className="font-bold text-gray-900 dark:text-white">Ticketing API</h4>
                            </div>
                            <div className="p-6 space-y-4">
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                        <span className="px-2 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-bold rounded">POST</span>
                                        <code className="text-sm font-mono text-gray-900 dark:text-white">/api/v1/tickets</code>
                                    </div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Create a new ticket</p>
                                    <CodeBlock 
                                        title="Request Body" 
                                        code={`{
  "ticketType": "adult" | "child" | "senior" | "group" | "vip",
  "quantity": 1,
  "visitorName": "John Doe",
  "visitorEmail": "john@example.com",
  "visitDate": "2025-11-25",
  "addOns": ["fast_pass", "meal_voucher"]
}`} 
                                    />
                                    <CodeBlock 
                                        title="Response (201 Created)" 
                                        code={`{
  "ticketId": "TKT-20251125-4F8A92",
  "qrCode": "data:image/png;base64,iVBORw0KGgo...",
  "price": 50.00,
  "tax": 4.00,
  "total": 54.00,
  "printJobId": "PRINT-827364",
  "status": "confirmed"
}`} 
                                    />
                                </div>

                                <div className="space-y-2 pt-4 border-t border-gray-200 dark:border-slate-700">
                                    <div className="flex items-center gap-2">
                                        <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs font-bold rounded">GET</span>
                                        <code className="text-sm font-mono text-gray-900 dark:text-white">/api/v1/tickets/:ticketId/validate</code>
                                    </div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Validate ticket at entry gate</p>
                                    <CodeBlock 
                                        title="Response (200 OK)" 
                                        code={`{
  "valid": true,
  "ticketType": "adult",
  "visitorName": "John Doe",
  "entryCount": 1,
  "maxEntries": 1,
  "expiryDate": "2025-11-25T23:59:59Z",
  "restrictions": ["no_reentry"]
}`} 
                                    />
                                </div>
                            </div>
                        </div>

                        {/* POS API */}
                        <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 overflow-hidden">
                            <div className="px-6 py-4 bg-emerald-50 dark:bg-emerald-900/20 border-b border-gray-200 dark:border-slate-700">
                                <h4 className="font-bold text-gray-900 dark:text-white">POS API</h4>
                            </div>
                            <div className="p-6 space-y-4">
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                        <span className="px-2 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-bold rounded">POST</span>
                                        <code className="text-sm font-mono text-gray-900 dark:text-white">/api/v1/orders</code>
                                    </div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Create new POS order</p>
                                    <CodeBlock 
                                        title="Request Body" 
                                        code={`{
  "terminalId": "POS-001",
  "cashierId": "CSH-123",
  "items": [
    { "productId": "f1", "quantity": 2 },
    { "productId": "m1", "quantity": 1 }
  ],
  "paymentMethod": "card" | "cash" | "digital_wallet",
  "discountCode": "SUMMER20"
}`} 
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Payment API */}
                        <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 overflow-hidden">
                            <div className="px-6 py-4 bg-yellow-50 dark:bg-yellow-900/20 border-b border-gray-200 dark:border-slate-700">
                                <h4 className="font-bold text-gray-900 dark:text-white">Payment API</h4>
                            </div>
                            <div className="p-6 space-y-4">
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                        <span className="px-2 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-bold rounded">POST</span>
                                        <code className="text-sm font-mono text-gray-900 dark:text-white">/api/v1/payments/charge</code>
                                    </div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Process payment transaction</p>
                                    <CodeBlock 
                                        title="Request Body" 
                                        code={`{
  "amount": 54.00,
  "currency": "USD",
  "orderId": "ORD-2025-8372",
  "paymentMethod": {
    "type": "card",
    "token": "tok_visa_4242",
    "saveCard": false
  },
  "metadata": {
    "customer_email": "john@example.com",
    "terminal_id": "POS-001"
  }
}`} 
                                    />
                                    <CodeBlock 
                                        title="Response (200 OK)" 
                                        code={`{
  "transactionId": "txn_1234567890",
  "status": "succeeded",
  "amount": 54.00,
  "fee": 1.87,
  "net": 52.13,
  "receipt_url": "https://api.stripe.com/...",
  "timestamp": "2025-11-25T12:03:45Z"
}`} 
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Database Schema Tab */}
            {activeTab === 'database' && (
                <div className="space-y-8 animate-fade-in">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Database Architecture & Schema</h3>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* PostgreSQL Schema */}
                        <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6 space-y-4">
                            <div className="flex items-center gap-2">
                                <HardDrive className="w-5 h-5 text-blue-500" />
                                <h4 className="font-bold text-gray-900 dark:text-white">PostgreSQL 15</h4>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Primary transactional database</p>
                            <CodeBlock 
                                title="models.py - Ticket Model" 
                                code={`from django.db import models
from django.utils import timezone
import uuid

class Ticket(models.Model):
    TICKET_TYPES = [
        ('adult', 'Adult'),
        ('child', 'Child'),
        ('senior', 'Senior'),
        ('group', 'Group'),
        ('vip', 'VIP'),
    ]
    
    id = models.UUIDField(primary_key=True, default=uuid.uuid4)
    ticket_number = models.CharField(max_length=50, unique=True)
    ticket_type = models.CharField(max_length=20, choices=TICKET_TYPES)
    visitor_name = models.CharField(max_length=255, blank=True)
    visitor_email = models.EmailField(blank=True)
    visit_date = models.DateField()
    qr_code = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    tax = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, default='active')
    entry_count = models.IntegerField(default=0)
    max_entries = models.IntegerField(default=1)
    created_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField()
    
    class Meta:
        db_table = 'tickets'
        indexes = [
            models.Index(fields=['ticket_number']),
            models.Index(fields=['visit_date']),
        ]
    
    def __str__(self):
        return f"{self.ticket_number} - {self.ticket_type}"`} 
                            />
                            <CodeBlock 
                                title="models.py - Order Models" 
                                code={`class Order(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4)
    order_number = models.CharField(max_length=50, unique=True)
    terminal_id = models.CharField(max_length=50)
    cashier = models.ForeignKey('auth.User', on_delete=models.PROTECT)
    subtotal = models.DecimalField(max_digits=10, decimal_places=2)
    tax = models.DecimalField(max_digits=10, decimal_places=2)
    discount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    total = models.DecimalField(max_digits=10, decimal_places=2)
    payment_method = models.CharField(max_length=50)
    status = models.CharField(max_length=20)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-created_at']

class OrderItem(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4)
    order = models.ForeignKey(Order, related_name='items', on_delete=models.CASCADE)
    product_id = models.CharField(max_length=50)
    quantity = models.IntegerField()
    unit_price = models.DecimalField(max_digits=10, decimal_places=2)
    subtotal = models.DecimalField(max_digits=10, decimal_places=2)
    
    def save(self, *args, **kwargs):
        self.subtotal = self.quantity * self.unit_price
        super().save(*args, **kwargs)`} 
                            />
                        </div>

                        {/* MongoDB Schema */}
                        <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6 space-y-4">
                            <div className="flex items-center gap-2">
                                <Database className="w-5 h-5 text-emerald-500" />
                                <h4 className="font-bold text-gray-900 dark:text-white">MongoDB 7</h4>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Analytics & reporting data</p>
                            <CodeBlock 
                                title="sales_analytics collection" 
                                code={`{
  _id: ObjectId("..."),
  date: ISODate("2025-11-25"),
  hour: 14,
  revenue: {
    tickets: 12500.00,
    food: 3200.00,
    merchandise: 1800.00,
    total: 17500.00
  },
  transactions: 156,
  visitors: 342,
  ticketBreakdown: {
    adult: 120,
    child: 85,
    senior: 22,
    group: 5,
    vip: 10
  },
  topProducts: [
    { id: "f1", name: "Hot Dog", units: 234 },
    { id: "f2", name: "Popcorn", units: 189 }
  ],
  metadata: {
    weather: "sunny",
    events: ["parade_2pm"]
  }
}`} 
                            />
                        </div>

                        {/* Redis Cache */}
                        <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6 space-y-4">
                            <div className="flex items-center gap-2">
                                <Zap className="w-5 h-5 text-red-500" />
                                <h4 className="font-bold text-gray-900 dark:text-white">Redis 7</h4>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">High-speed caching layer</p>
                            <div className="text-sm space-y-2 text-gray-600 dark:text-gray-400">
                                <p><strong>Session Storage:</strong></p>
                                <code className="block bg-slate-900 text-emerald-400 p-2 rounded font-mono text-xs">
                                    session:user:123 → {'{'}jwt_token, expires, metadata{'}'}
                                </code>
                                <p className="mt-4"><strong>Product Catalog Cache:</strong></p>
                                <code className="block bg-slate-900 text-emerald-400 p-2 rounded font-mono text-xs">
                                    product:f1 → {'{'}name, price, stock, category{'}'}
                                </code>
                                <p className="mt-4"><strong>Rate Limiting:</strong></p>
                                <code className="block bg-slate-900 text-emerald-400 p-2 rounded font-mono text-xs">
                                    ratelimit:api:192.168.1.100 → 98/100 requests
                                </code>
                            </div>
                        </div>

                        {/* TimescaleDB */}
                        <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6 space-y-4">
                            <div className="flex items-center gap-2">
                                <Activity className="w-5 h-5 text-purple-500" />
                                <h4 className="font-bold text-gray-900 dark:text-white">TimescaleDB</h4>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Time-series metrics</p>
                            <CodeBlock 
                                title="system_metrics hypertable" 
                                code={`CREATE TABLE system_metrics (
  time TIMESTAMPTZ NOT NULL,
  service_name VARCHAR(50),
  metric_type VARCHAR(50),
  value DOUBLE PRECISION,
  tags JSONB
);

SELECT create_hypertable(
  'system_metrics', 
  'time'
);

-- Query example: API latency over time
SELECT 
  time_bucket('5 minutes', time) AS bucket,
  service_name,
  AVG(value) as avg_latency_ms
FROM system_metrics
WHERE metric_type = 'api_latency'
  AND time > NOW() - INTERVAL '1 hour'
GROUP BY bucket, service_name;`} 
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
                <div className="space-y-8 animate-fade-in">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Security Architecture</h3>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Authentication */}
                        <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6 space-y-4">
                            <div className="flex items-center gap-2">
                                <Lock className="w-5 h-5 text-blue-500" />
                                <h4 className="font-bold text-gray-900 dark:text-white">Authentication & Authorization</h4>
                            </div>
                            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                                <li className="flex items-start gap-2">
                                    <span className="text-emerald-500 mt-1">✓</span>
                                    <span><strong>JWT Tokens:</strong> HS256 algorithm, 1-hour expiry, refresh token rotation</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-emerald-500 mt-1">✓</span>
                                    <span><strong>RBAC:</strong> Role-based access control (Admin, Manager, Cashier, Viewer)</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-emerald-500 mt-1">✓</span>
                                    <span><strong>OAuth 2.0:</strong> SSO integration for enterprise deployments</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-emerald-500 mt-1">✓</span>
                                    <span><strong>MFA:</strong> Optional two-factor authentication via TOTP</span>
                                </li>
                            </ul>
                        </div>

                        {/* Encryption */}
                        <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6 space-y-4">
                            <div className="flex items-center gap-2">
                                <ShieldCheck className="w-5 h-5 text-emerald-500" />
                                <h4 className="font-bold text-gray-900 dark:text-white">Data Encryption</h4>
                            </div>
                            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                                <li className="flex items-start gap-2">
                                    <span className="text-emerald-500 mt-1">✓</span>
                                    <span><strong>TLS 1.3:</strong> All API communications encrypted in transit</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-emerald-500 mt-1">✓</span>
                                    <span><strong>AES-256:</strong> Database encryption at rest</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-emerald-500 mt-1">✓</span>
                                    <span><strong>PCI-DSS Level 1:</strong> Payment data never stored in plain text</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-emerald-500 mt-1">✓</span>
                                    <span><strong>Key Rotation:</strong> Automated 90-day encryption key rotation</span>
                                </li>
                            </ul>
                        </div>

                        {/* Rate Limiting */}
                        <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6 space-y-4">
                            <div className="flex items-center gap-2">
                                <Cpu className="w-5 h-5 text-orange-500" />
                                <h4 className="font-bold text-gray-900 dark:text-white">Rate Limiting & DDoS Protection</h4>
                            </div>
                            <CodeBlock 
                                title="Kong Gateway Configuration" 
                                code={`plugins:
  - name: rate-limiting
    config:
      minute: 100
      hour: 1000
      policy: redis
      fault_tolerant: true
      
  - name: ip-restriction
    config:
      allow: ["10.0.0.0/8"]
      
  - name: request-size-limiting
    config:
      allowed_payload_size: 10`} 
                            />
                        </div>

                        {/* Compliance */}
                        <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6 space-y-4">
                            <div className="flex items-center gap-2">
                                <FileJson className="w-5 h-5 text-purple-500" />
                                <h4 className="font-bold text-gray-900 dark:text-white">Compliance & Auditing</h4>
                            </div>
                            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                                <li className="flex items-start gap-2">
                                    <span className="text-emerald-500 mt-1">✓</span>
                                    <span><strong>GDPR:</strong> Customer data anonymization and deletion workflows</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-emerald-500 mt-1">✓</span>
                                    <span><strong>Audit Logs:</strong> All transactions logged with immutable timestamps</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-emerald-500 mt-1">✓</span>
                                    <span><strong>SOC 2 Type II:</strong> Annual compliance certification</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-emerald-500 mt-1">✓</span>
                                    <span><strong>Penetration Testing:</strong> Quarterly security assessments</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Deployment Architecture */}
                    <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 p-6 space-y-4">
                        <div className="flex items-center gap-2">
                            <Cloud className="w-5 h-5 text-cyan-500" />
                            <h4 className="font-bold text-gray-900 dark:text-white">Deployment & Infrastructure</h4>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Deployment Stack</h5>
                                <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                                    <li>• Single Django Application</li>
                                    <li>• Gunicorn WSGI Server</li>
                                    <li>• NGINX Reverse Proxy</li>
                                    <li>• Celery for async tasks</li>
                                </ul>
                            </div>
                            <div>
                                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Infrastructure</h5>
                                <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                                    <li>• Single VPS (AWS EC2 / DigitalOcean)</li>
                                    <li>• PostgreSQL 15 Database</li>
                                    <li>• Redis for caching & sessions</li>
                                    <li>• Local or S3 media storage</li>
                                </ul>
                            </div>
                            <div>
                                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Monitoring</h5>
                                <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                                    <li>• django-debug-toolbar (dev)</li>
                                    <li>• Sentry for error tracking</li>
                                    <li>• New Relic APM</li>
                                    <li>• CloudWatch logs</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
