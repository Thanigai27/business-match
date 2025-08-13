import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Card, Form, Button } from "react-bootstrap";
import "./Onboarding.css"; // custom styles

export default function Onboarding() {
  const { role } = useParams();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors }} = useForm();

  function onSubmit(data) {
    localStorage.setItem('userProfile', JSON.stringify({ role, ...data }));
    navigate('/marketplace');
  }

  return (
    <div className="onboarding-bg d-flex justify-content-center align-items-center min-vh-100">
      <Card className="onboarding-card p-4 animate-fade-in">
        <h4 className="text-center mb-3">
          {role === 'seller' ? 'Seller' : 'Buyer'} Onboarding
        </h4>
        <p className="text-muted text-center">
          A quick setup to match you better.
        </p>

        <Form onSubmit={handleSubmit(onSubmit)}>
          <Form.Group className="mb-3">
            <Form.Label>Full name</Form.Label>
            <Form.Control {...register('fullName', { required: true })} />
            {errors.fullName && <div className="text-danger small">Required</div>}
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Company / Entity</Form.Label>
            <Form.Control {...register('company')} />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control type="email" {...register('email', { required: true })} />
            {errors.email && <div className="text-danger small">Required</div>}
          </Form.Group>

          {role === 'buyer' ? (
            <>
              <Form.Group className="mb-3">
                <Form.Label>Budget (min)</Form.Label>
                <Form.Control type="number" {...register('budgetMin')} />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Budget (max)</Form.Label>
                <Form.Control type="number" {...register('budgetMax')} />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Preferred industries</Form.Label>
                <Form.Control {...register('industries')} placeholder="e.g. F&B, Retail" />
              </Form.Group>
            </>
          ) : (
            <>
              <Form.Group className="mb-3">
                <Form.Label>What are you selling? (brief)</Form.Label>
                <Form.Control {...register('sellDesc')} />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Target buyer profile</Form.Label>
                <Form.Control {...register('targetBuyer')} />
              </Form.Group>
            </>
          )}

          <div className="text-center mt-4">
            <Button type="submit" className="btn-animated">
              Finish
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
}
