import { Request, Response } from 'express';
import Order from '../models/Order';

export const getOrders = async (req: Request, res: Response) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch orders', error });
  }
};

export const getOrderById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params; // orderId
    const order = await Order.findOne({ orderId: id });
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch order', error });
  }
};

export const createOrder = async (req: Request, res: Response) => {
  try {
    const payload = req.body;

    // generate an orderId if not provided
    if (!payload.orderId) {
      payload.orderId = `ORD-${Date.now()}`;
    }

    const exists = await Order.findOne({ orderId: payload.orderId });
    if (exists) {
      return res.status(409).json({ message: 'OrderId already exists' });
    }

    const order = await Order.create(payload);
    res.status(201).json(order);
  } catch (error) {
    res.status(400).json({ message: 'Failed to create order', error });
  }
};