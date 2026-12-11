'use client';

import Link from 'fumadocs-core/link';
import { Check, Ellipsis, Minus, UserPlus } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
} from '@/registry/dhatu/ui/alert-dialog';
import { Badge } from '@/registry/dhatu/ui/badge';
import { Button } from '@/registry/dhatu/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/registry/dhatu/ui/card';
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogTitle,
} from '@/registry/dhatu/ui/dialog';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/dhatu/ui/field';
import { Input } from '@/registry/dhatu/ui/input';
import { Menu, MenuItem, MenuPopup, MenuSeparator, MenuTrigger } from '@/registry/dhatu/ui/menu';
import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from '@/registry/dhatu/ui/meter';
import {
  Select,
  SelectIcon,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectList,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/dhatu/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/dhatu/ui/table';
import { useToastManager } from '@/registry/dhatu/ui/toast';
import { CURRENT_USER, type Member, permissions, type Role, roles } from './data';
import { PageHeader, Person } from './parts';
import { useStudio } from './studio';

const assignable = roles.filter((role) => role !== 'Owner').map((role) => ({ value: role, label: role }));

function RoleSelect({ value, onChange, label }: { value: Role; onChange: (role: Role) => void; label: string }) {
  return (
    <Select value={value} items={assignable} onValueChange={(next) => next && onChange(next as Role)}>
      <SelectTrigger aria-label={label} size="sm" className="w-32">
        <SelectValue />
        <SelectIcon />
      </SelectTrigger>
      <SelectPopup>
        <SelectList>
          {assignable.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              <SelectItemText>{item.label}</SelectItemText>
              <SelectItemIndicator />
            </SelectItem>
          ))}
        </SelectList>
      </SelectPopup>
    </Select>
  );
}

export default function Team() {
  const { members, setMembers, plan, record } = useStudio();
  const toasts = useToastManager();
  const [inviting, setInviting] = useState(false);
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<Role>('Staff');
  const [error, setError] = useState('');
  const [removing, setRemoving] = useState<Member>();
  const full = members.length >= plan.seats;

  function invite() {
    const address = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
      setError('Enter an email address, such as name@example.com.');
      return;
    }
    if (members.some((member) => member.email === address)) {
      setError('That person is already in this workspace.');
      return;
    }
    const name = address
      .split('@')[0]
      .split(/[._-]+/)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ');
    setMembers((current) => [
      ...current,
      { id: `m-${address}`, name, email: address, role, status: 'Invited', lastActive: 'Invited today' },
    ]);
    record('Team', `Invited ${name} as ${role}`);
    toasts.add({ type: 'success', title: 'Invitation sent', description: address });
    setInviting(false);
    setEmail('');
    setRole('Staff');
    setError('');
  }

  return (
    <>
      <PageHeader title="Team" description="People who can sign in to this workspace, and what each role may do.">
        <Button
          onClick={() => setInviting(true)}
          disabled={full}
          focusableWhenDisabled
          aria-describedby={full ? 'seats-full' : undefined}
        >
          <UserPlus />
          Invite person
        </Button>
      </PageHeader>

      <Card>
        <CardContent className="grid gap-2">
          <Meter value={members.length} max={plan.seats} intent={full ? 'warning' : 'primary'}>
            <MeterLabel>Seats on the {plan.name} plan</MeterLabel>
            <MeterValue>{() => `${members.length} of ${plan.seats}`}</MeterValue>
            <MeterTrack>
              <MeterIndicator />
            </MeterTrack>
          </Meter>
          {full && (
            <p id="seats-full" className={cn(typography.bodySmall, 'text-muted-foreground')}>
              Every seat is taken. Remove someone, or{' '}
              <Link
                href="/workspace/billing"
                className="rounded-sm text-foreground underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"
              >
                change plan
              </Link>{' '}
              to invite more people.
            </p>
          )}
        </CardContent>
      </Card>

      <TableContainer aria-label="Team members">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Person</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Last active</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {members.map((member) => (
              <TableRow key={member.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Person name={member.name} />
                    <div className="grid">
                      <span className={typography.label}>
                        {member.name}
                        {member.name === CURRENT_USER && <span className="text-muted-foreground"> (you)</span>}
                      </span>
                      <span className={cn(typography.caption, 'text-muted-foreground')}>{member.email}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  {member.role === 'Owner' ? (
                    'Owner'
                  ) : (
                    <RoleSelect
                      label={`Role for ${member.name}`}
                      value={member.role}
                      onChange={(next) => {
                        if (next === member.role) return;
                        setMembers((current) =>
                          current.map((item) => (item.id === member.id ? { ...item, role: next } : item)),
                        );
                        record('Team', `Changed ${member.name} from ${member.role} to ${next}`);
                      }}
                    />
                  )}
                </TableCell>
                <TableCell>
                  <Badge intent={member.status === 'Active' ? 'success' : 'neutral'}>{member.status}</Badge>
                </TableCell>
                <TableCell className="whitespace-nowrap text-muted-foreground">{member.lastActive}</TableCell>
                <TableCell className="text-end">
                  {member.role !== 'Owner' && (
                    <Menu>
                      <MenuTrigger
                        render={
                          <Button
                            size="sm"
                            variant="ghost"
                            intent="neutral"
                            aria-label={`Actions for ${member.name}`}
                          />
                        }
                      >
                        <Ellipsis />
                      </MenuTrigger>
                      <MenuPopup align="end">
                        {member.status === 'Invited' && (
                          <MenuItem
                            onClick={() => toasts.add({ title: 'Invitation sent again', description: member.email })}
                          >
                            Resend invitation
                          </MenuItem>
                        )}
                        <MenuItem
                          onClick={() => {
                            navigator.clipboard?.writeText(member.email);
                            toasts.add({ title: 'Email address copied' });
                          }}
                        >
                          Copy email address
                        </MenuItem>
                        <MenuSeparator />
                        <MenuItem intent="destructive" onClick={() => setRemoving(member)}>
                          {member.status === 'Invited' ? 'Cancel invitation' : 'Remove from workspace'}
                        </MenuItem>
                      </MenuPopup>
                    </Menu>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Card>
        <CardHeader>
          <CardTitle>Roles and permissions</CardTitle>
          <CardDescription>Roles are fixed. Change what someone can do by changing their role above.</CardDescription>
        </CardHeader>
        <CardContent>
          <TableContainer aria-label="Permissions by role">
            <Table size="sm">
              <TableHeader>
                <TableRow>
                  <TableHead>Permission</TableHead>
                  {roles.map((item) => (
                    <TableHead key={item} className="text-center">
                      {item}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {permissions.map((permission) => (
                  <TableRow key={permission.label}>
                    <TableHead scope="row" className="font-normal">
                      <span className="grid">
                        <span className="text-foreground">{permission.label}</span>
                        <span className={cn(typography.caption, 'text-muted-foreground')}>{permission.detail}</span>
                      </span>
                    </TableHead>
                    {roles.map((item) => {
                      const allowed = permission.roles.includes(item);
                      return (
                        <TableCell key={item} className="text-center">
                          {allowed ? (
                            <Check aria-hidden="true" className="inline size-4 text-success" />
                          ) : (
                            <Minus aria-hidden="true" className="inline size-4 text-muted-foreground" />
                          )}
                          <span className="sr-only">{allowed ? 'Allowed' : 'Not allowed'}</span>
                        </TableCell>
                      );
                    })}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      <Dialog
        open={inviting}
        onOpenChange={(open) => {
          setInviting(open);
          if (!open) setError('');
        }}
      >
        <DialogPopup size="sm">
          <form
            noValidate
            className="contents"
            onSubmit={(event) => {
              event.preventDefault();
              invite();
            }}
          >
            <DialogHeader>
              <DialogTitle>Invite a person</DialogTitle>
              <DialogDescription>
                They get an email with a link to join. {plan.seats - members.length} of {plan.seats} seats are free.
              </DialogDescription>
            </DialogHeader>
            <DialogBody className="grid gap-form-gap">
              <Field invalid={Boolean(error)}>
                <FieldLabel>Email address</FieldLabel>
                <Input
                  type="email"
                  autoComplete="off"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setError('');
                  }}
                />
                <FieldError match={Boolean(error)}>{error}</FieldError>
              </Field>
              <Field>
                <FieldLabel>Role</FieldLabel>
                <RoleSelect label="Role" value={role} onChange={setRole} />
                <FieldDescription>
                  {role === 'Manager'
                    ? 'Managers can invite people and change settings, but not billing.'
                    : 'Staff can edit bookings and reply to guests.'}
                </FieldDescription>
              </Field>
            </DialogBody>
            <DialogFooter>
              <DialogClose render={<Button type="button" variant="outline" intent="neutral" />}>Cancel</DialogClose>
              <Button type="submit">Send invitation</Button>
            </DialogFooter>
          </form>
        </DialogPopup>
      </Dialog>

      <AlertDialog open={Boolean(removing)} onOpenChange={(open) => !open && setRemoving(undefined)}>
        <AlertDialogPopup size="sm">
          <AlertDialogHeader>
            <AlertDialogTitle>
              {removing?.status === 'Invited' ? 'Cancel this invitation?' : `Remove ${removing?.name}?`}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {removing?.status === 'Invited'
                ? `The link sent to ${removing?.email} stops working and the seat is freed.`
                : `${removing?.name} loses access straight away. Their bookings and replies stay in the workspace.`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button variant="outline" intent="neutral" />}>Keep</AlertDialogClose>
            <AlertDialogClose
              render={<Button intent="destructive" />}
              onClick={() => {
                if (!removing) return;
                setMembers((current) => current.filter((item) => item.id !== removing.id));
                record(
                  'Team',
                  removing.status === 'Invited'
                    ? `Cancelled the invitation for ${removing.name}`
                    : `Removed ${removing.name} from the workspace`,
                );
                toasts.add({ title: removing.status === 'Invited' ? 'Invitation cancelled' : 'Person removed' });
              }}
            >
              {removing?.status === 'Invited' ? 'Cancel invitation' : 'Remove'}
            </AlertDialogClose>
          </AlertDialogFooter>
        </AlertDialogPopup>
      </AlertDialog>
    </>
  );
}
