import { Request, Response } from 'express';

export const loginUser = (req: Request, res: Response) => {
  res.json({ message: 'Login mock successful', token: 'mock-jwt-token' });
};

export const registerUser = (req: Request, res: Response) => {
  res.json({ message: 'Registration mock successful' });
};

export const getCompanies = (req: Request, res: Response) => {
  res.json([
    { id: 1, name: 'Google', location: 'Bangalore' },
    { id: 2, name: 'Microsoft', location: 'Hyderabad' }
  ]);
};

export const getCompanyById = (req: Request, res: Response) => {
  const { id } = req.params;
  res.json({ id, name: 'Google', roles: ['SDE', 'APM'], package: '30 LPA' });
};

export const getExperiences = (req: Request, res: Response) => {
  res.json([
    { id: 1, role: 'SDE 1', companyId: 1, author: 'Priya S.', status: 'Accepted' }
  ]);
};

export const addExperience = (req: Request, res: Response) => {
  const data = req.body;
  res.status(201).json({ message: 'Experience added successfully', data });
};
