export interface Project {
  id: string
  title: string
  summary: string
  tags: string[]
  images: string[] // paths such as '/pos-1.png'; the first is shown large
  liveUrl: string
  codeUrl: string
}

export const projects: Project[] = [
  {
    id: 'supply-hub',
    title: 'Supply chain system',
    summary:
      'A team project for B2B inventory: stock, suppliers, customers, invoices and reports, with role-based staff accounts. I own the employees module.',
    tags: ['React', 'Flask', 'Team project'],
    images: ['/supply-hub.jpeg'],
    liveUrl: '',
    codeUrl: '',
  },
  {
    id: 'pos',
    title: 'Point of sale',
    summary:
      'A multi-branch till and stock app for retail shops, with roles for managers, cashiers, stock managers and supervisors.',
    tags: ['React', 'TypeScript', 'Flask'],
    images: ['/pos-dashboard.png', '/pos-expiry.png', '/pos-products.png'],
    liveUrl: '',
    codeUrl: 'https://github.com/darktotem/point-of-sale-management',
  },
]
